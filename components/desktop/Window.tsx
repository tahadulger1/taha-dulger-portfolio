import {useText} from './text';
import {memo, useLayoutEffect, useMemo, useRef, type Dispatch, type PointerEvent as ReactPointerEvent} from 'react';
import {useWindowTitle} from './context';
import {Icon} from './icons';
import {flyFromButton, flyToButton, resizeFrom} from './motion';
import {apps, type AppId} from './registry';
import {play} from './sound';
import {clampPosition, MIN_SIZE, type Area, type Rect, type Win, type WindowsAction} from './windows';
import s from './desktop.module.css';

const edges = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'] as const;
type Edge = (typeof edges)[number];

function resized(start: Rect, edge: Edge, dx: number, dy: number, area: Area): Rect {
  const next = {...start};
  if (edge.includes('e')) next.w = Math.max(MIN_SIZE.w, Math.min(start.w + dx, area.w - start.x));
  if (edge.includes('s')) next.h = Math.max(MIN_SIZE.h, Math.min(start.h + dy, area.h - start.y));
  if (edge.includes('w')) {
    next.w = Math.max(MIN_SIZE.w, start.w - Math.max(dx, -start.x));
    next.x = start.x + start.w - next.w;
  }
  if (edge.includes('n')) {
    next.h = Math.max(MIN_SIZE.h, start.h - Math.max(dy, -start.y));
    next.y = start.y + start.h - next.h;
  }
  return next;
}

type Props = {
  win: Win;
  active: boolean;
  z: number;
  area: Area;
  dispatch: Dispatch<WindowsAction>;
  onClose: (id: AppId) => void;
};

function Window({win, active, z, area, dispatch, onClose}: Props) {
  const t = useText('Window');
  const ref = useRef<HTMLDivElement>(null);
  const {id, rect, minimized, maximized} = win;
  const {icon, Content} = apps[id];
  const title = useWindowTitle()(id);

  // İçerik, sürükleme ve odak değişimlerinde yeniden çizilmez.
  const content = useMemo(() => <Content />, [Content]);

  const wasMinimized = useRef<boolean | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || wasMinimized.current === minimized) return;
    wasMinimized.current = minimized;
    play(minimized ? 'minimize' : 'open');
    const button = document.getElementById(`task-${id}`);
    if (minimized) flyToButton(el, button);
    else flyFromButton(el, button);
  }, [minimized, id]);

  const toggleMaximize = () => {
    const before = ref.current?.getBoundingClientRect();
    dispatch({type: 'toggleMaximize', id});
    if (before) requestAnimationFrame(() => ref.current && resizeFrom(ref.current, before));
  };

  /** Sürükleme sırasında yalnızca stil değişir; durum bırakınca yazılır. */
  const track = (event: ReactPointerEvent<HTMLElement>, next: (dx: number, dy: number) => Rect) => {
    const el = ref.current;
    if (!el || event.button !== 0 || maximized) return;
    const handle = event.currentTarget;
    const {clientX, clientY, pointerId} = event;
    let latest: Rect | null = null;

    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      latest = next(e.clientX - clientX, e.clientY - clientY);
      el.style.left = `${latest.x}px`;
      el.style.top = `${latest.y}px`;
      el.style.width = `${latest.w}px`;
      el.style.height = `${latest.h}px`;
    };
    const end = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', end);
      handle.removeEventListener('pointercancel', end);
      delete document.documentElement.dataset.dragging;
      if (latest) dispatch({type: 'setRect', id, rect: latest});
    };

    handle.setPointerCapture(pointerId);
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
    document.documentElement.dataset.dragging = '';
  };

  const focus = () => dispatch({type: 'focus', id});

  return (
    <div
      ref={ref}
      id={`win-${id}`}
      role="dialog"
      aria-labelledby={`title-${id}`}
      tabIndex={-1}
      className={s.window}
      data-active={active || undefined}
      data-maximized={maximized || undefined}
      style={{
        ...(maximized
          ? {left: 0, top: 0, width: area.w, height: area.h}
          : {left: rect.x, top: rect.y, width: rect.w, height: rect.h}),
        zIndex: z,
        visibility: minimized ? 'hidden' : 'visible'
      }}
      onPointerDown={focus}
      onFocus={minimized ? undefined : focus}
    >
      <header
        className={s.titlebar}
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest('button')) return;
          track(event, (dx, dy) => clampPosition({...rect, x: rect.x + dx, y: rect.y + dy}, area));
        }}
        onDoubleClick={(event) => !(event.target as HTMLElement).closest('button') && toggleMaximize()}
      >
        <Icon id={icon} size={20} />
        <h2 id={`title-${id}`}>{title}</h2>
        <button type="button" aria-label={t('minimize')} title={t('minimize')} onClick={() => dispatch({type: 'minimize', id})}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 12h7" />
          </svg>
        </button>
        <button
          type="button"
          aria-label={t(maximized ? 'restore' : 'maximize')}
          title={t(maximized ? 'restore' : 'maximize')}
          onClick={toggleMaximize}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {maximized ? <path d="M5.5 5.5V3H13v7h-2.5M3 6h7.5v7H3Z" /> : <path d="M3 3h10v10H3ZM3 4.5h10" />}
          </svg>
        </button>
        <button type="button" className={s.close} aria-label={t('close')} title={t('close')} onClick={() => onClose(id)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
      </header>
      <div className={s.content}>{content}</div>
      {!maximized &&
        edges.map((edge) => (
          <span
            key={edge}
            className={s.edge}
            data-edge={edge}
            onPointerDown={(event) => track(event, (dx, dy) => resized(rect, edge, dx, dy, area))}
          />
        ))}
    </div>
  );
}

export default memo(Window);
