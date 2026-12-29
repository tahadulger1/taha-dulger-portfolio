'use client';

import {TextProvider, useLocale, useText} from './text';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent
} from 'react';
import {profile, type Locale} from '@/content';
import {changeMode} from '@/lib/mode';
import {DesktopContext, useDesktop, type DesktopApi} from './context';
import {Icon} from './icons';
import {vanish} from './motion';
import {apps, desktopApps, type AppId} from './registry';
import Taskbar from './Taskbar';
import {useMenu} from './useMenu';
import {useOpen} from './useOpen';
import Wallpaper, {wallpapers, type WallpaperId} from './Wallpaper';
import Window from './Window';
import {activeWindow, windowsReducer, type Area} from './windows';
import s from './desktop.module.css';

const WALLPAPER_KEY = 'masa7:wallpaper';
const HINT_KEY = 'masa7:hint-seen';
const TASKBAR_HEIGHT = 42;

const store = {
  get(key: string) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Depolama engelli: tercih yalnızca bu ziyaret için geçerli.
    }
  }
};

export default function DesktopRoot({locale, messages}: {locale: Locale; messages: Record<string, unknown>}) {
  return (
    <TextProvider locale={locale} messages={messages}>
      <Desktop />
    </TextProvider>
  );
}

const currentArea = (): Area => ({w: window.innerWidth, h: window.innerHeight - TASKBAR_HEIGHT});

function Desktop() {
  const t = useText('Desktop');
  const [area, setArea] = useState<Area>(currentArea);
  const [state, dispatch] = useReducer(windowsReducer, {windows: [], stack: []});
  const [startOpen, setStartOpen] = useState(false);
  const [menu, setMenu] = useState<{x: number; y: number} | null>(null);
  const [refreshes, setRefreshes] = useState(0);
  const [hint, setHint] = useState(false);
  const [wallpaper, setWallpaperState] = useState<WallpaperId>(
    () => wallpapers.find((id) => id === store.get(WALLPAPER_KEY)) ?? 'day'
  );

  const active = activeWindow(state);
  const areaRef = useRef(area);
  areaRef.current = area;

  const [paths, setPaths] = useState<DesktopApi['paths']>({});

  const setPath = useCallback((id: AppId, path: string) => setPaths((all) => ({...all, [id]: path})), []);

  const openApp = useCallback((id: AppId, path?: string) => {
    if (path !== undefined) setPath(id, path);
    dispatch({type: 'open', id, size: apps[id].size, area: areaRef.current});
  }, [setPath]);

  const closeApp = useCallback((id: AppId) => {
    vanish(document.getElementById(`win-${id}`), () => {
      dispatch({type: 'close', id});
      setPaths(({[id]: _closed, ...others}) => others);
    });
  }, []);

  const api = useMemo<DesktopApi>(
    () => ({
      openApp,
      paths,
      setPath,
      goToWeb: () => changeMode('web'),
      wallpaper,
      setWallpaper: (id) => {
        setWallpaperState(id);
        store.set(WALLPAPER_KEY, id);
      }
    }),
    [openApp, paths, setPath, wallpaper]
  );

  useEffect(() => openApp('readme'), [openApp]);

  useEffect(() => {
    const onResize = () => {
      const next = currentArea();
      setArea(next);
      dispatch({type: 'fit', area: next});
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (store.get(HINT_KEY) || window.matchMedia('(pointer: coarse)').matches) return;
    const timer = window.setTimeout(() => {
      // Bu arada bir simge açıldıysa ipucuna gerek kalmadı.
      if (!store.get(HINT_KEY)) setHint(true);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const dismissHint = useCallback(() => {
    setHint(false);
    store.set(HINT_KEY, '1');
  }, []);

  // Odak hep öndeki pencerede; pencere kalmadıysa onu açan simgede.
  const lastActive = useRef<AppId | undefined>(undefined);
  useEffect(() => {
    if (active) {
      const el = document.getElementById(`win-${active}`);
      if (el && !el.contains(document.activeElement)) el.focus({preventScroll: true});
    } else if (lastActive.current) {
      const id = lastActive.current;
      (document.getElementById(`task-${id}`) ?? document.getElementById(`icon-${id}`))?.focus();
    }
    lastActive.current = active;
  }, [active]);

  // Pencere içinde yer değişince tıklanan düğme kaybolabilir; odak pencerede kalsın.
  useEffect(() => {
    if (active && document.activeElement === document.body) {
      document.getElementById(`win-${active}`)?.focus({preventScroll: true});
    }
  }, [paths, active]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (startOpen) {
        setStartOpen(false);
        document.getElementById('start-button')?.focus();
      } else if (menu) setMenu(null);
      else if (active) closeApp(active);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [startOpen, menu, active, closeApp]);

  const onContextMenu = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest('[role=dialog]')) return;
    event.preventDefault();
    const box = (event.target as HTMLElement).getBoundingClientRect();
    // Klavyeden (Shift+F10) açılınca imleç konumu gelmez.
    const fromKeyboard = event.clientX === 0 && event.clientY === 0;
    setStartOpen(false);
    setMenu(fromKeyboard ? {x: box.left + 20, y: box.top + 20} : {x: event.clientX, y: event.clientY});
  };

  return (
    <DesktopContext.Provider value={api}>
      <main className={s.desktop} aria-label={t('label')}>
        <h1 className="sr-only">{profile.name}</h1>
        <div className={s.surface} onContextMenu={onContextMenu}>
          <Wallpaper id={wallpaper} className={s.wallpaper} />
          <Icons key={refreshes} blink={refreshes > 0} onOpen={dismissHint} />
          {state.windows.map((win) => (
            <Window
              key={win.id}
              win={win}
              active={active === win.id}
              z={state.stack.indexOf(win.id) + 1}
              area={area}
              dispatch={dispatch}
              onClose={closeApp}
            />
          ))}
          {hint && <Hint onClose={dismissHint} />}
        </div>
        <Taskbar
          windows={state.windows}
          active={active}
          startOpen={startOpen}
          setStartOpen={setStartOpen}
          dispatch={dispatch}
        />
        {menu && (
          <ContextMenu
            {...menu}
            area={area}
            onClose={() => setMenu(null)}
            onRefresh={() => setRefreshes((n) => n + 1)}
            onMinimizeAll={() => dispatch({type: 'minimizeAll'})}
          />
        )}
      </main>
    </DesktopContext.Provider>
  );
}

function Icons({blink, onOpen}: {blink: boolean; onOpen: () => void}) {
  const t = useText('Desktop');
  const names = useText('Apps');
  const locale = useLocale();
  const {openApp} = useDesktop();
  const onOpenIcon = useOpen();

  const open = (id: AppId) => {
    onOpen();
    openApp(id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const step = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[event.key];
    if (!step) return;
    event.preventDefault();
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button, a'));
    const at = items.indexOf(document.activeElement as HTMLElement);
    items[(at + step + items.length) % items.length]?.focus();
  };

  return (
    <nav aria-label={t('icons')} onKeyDown={onKeyDown} data-blink={blink || undefined} className={s.iconsWrap}>
      <ul className={s.icons}>
        {desktopApps.map((id) => (
          <li key={id}>
            <button
              type="button"
              id={`icon-${id}`}
              className={s.icon}
              {...onOpenIcon(() => open(id))}
            >
              <Icon id={apps[id].icon} />
              <span>{names(id)}</span>
            </button>
          </li>
        ))}
      </ul>
      <a
        href={locale === 'tr' ? '/cv' : '/en/cv'}
        target="_blank"
        rel="noopener"
        className={`${s.icon} ${s.cvIcon}`}
      >
        <Icon id="cv" />
        <span>{names('cv')}</span>
      </a>
    </nav>
  );
}

function Hint({onClose}: {onClose: () => void}) {
  const t = useText('Hint');
  return (
    <div className={s.hint} role="status">
      <p>
        <b>{t('title')}</b>
        {t('text')}
      </p>
      <button type="button" aria-label={t('close')} title={t('close')} onClick={onClose}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m4 4 8 8M12 4l-8 8" />
        </svg>
      </button>
    </div>
  );
}

function ContextMenu({
  x,
  y,
  area,
  onClose,
  onRefresh,
  onMinimizeAll
}: {
  x: number;
  y: number;
  area: Area;
  onClose: () => void;
  onRefresh: () => void;
  onMinimizeAll: () => void;
}) {
  const t = useText('Menu');
  const desktop = useText('Desktop');
  const {openApp, goToWeb} = useDesktop();
  const {ref, onKeyDown} = useMenu<HTMLDivElement>(onClose);
  const [position, setPosition] = useState({left: x, top: y});

  useLayoutEffect(() => {
    const box = ref.current!.getBoundingClientRect();
    setPosition({
      left: Math.max(4, Math.min(x, area.w - box.width - 4)),
      top: Math.max(4, Math.min(y, area.h - box.height - 4))
    });
  }, [x, y, area, ref]);

  const item = (label: string, action: () => void) => (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        onClose();
        action();
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      ref={ref}
      role="menu"
      aria-label={t('label')}
      className={s.context}
      style={position}
      onKeyDown={onKeyDown}
      onContextMenu={(event) => event.preventDefault()}
    >
      {item(t('refresh'), onRefresh)}
      {item(t('minimizeAll'), onMinimizeAll)}
      <hr />
      {item(t('wallpaper'), () => openApp('wallpaper'))}
      {item(desktop('webVersion'), () => goToWeb())}
    </div>
  );
}
