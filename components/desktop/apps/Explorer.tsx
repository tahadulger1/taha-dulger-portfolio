import {useEffect, useRef, type ReactNode} from 'react';
import {Icon, type IconId} from '../icons';
import {useText} from '../text';
import {useOpen} from '../useOpen';
import s from './explorer.module.css';

/**
 * Klasör pencerelerinin ortak çatısı: adres satırı, yan bölme, içerik.
 * `path` değişince odak yeni içeriğe taşınır, klavyeyle gezen kaybolmaz.
 */
export function Explorer({
  icon,
  address,
  path,
  onBack,
  side,
  children
}: {
  icon: IconId;
  address: string[];
  path: string;
  onBack: () => void;
  side: ReactNode;
  children: ReactNode;
}) {
  const t = useText('Explorer');
  const view = useRef<HTMLDivElement>(null);
  const shown = useRef(path);

  useEffect(() => {
    if (shown.current === path) return;
    shown.current = path;
    view.current?.scrollTo(0, 0);
    const focused = document.activeElement;
    if (focused === document.body || focused?.closest('[role=dialog]')?.contains(view.current)) {
      view.current?.focus({preventScroll: true});
    }
  }, [path]);

  return (
    <div className={s.explorer}>
      <div className={s.bar}>
        <button type="button" className={s.back} disabled={!path} onClick={onBack}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M9 3 4 8l5 5M4.500 8H13" />
          </svg>
          {t('back')}
        </button>
        <p className={s.address}>
          <span className="sr-only">{t('address')}: </span>
          <Icon id={icon} size={18} />
          <span>{[t('desktop'), ...address].join(' \\ ')}</span>
        </p>
      </div>
      <div className={s.body}>
        <aside className={s.side}>{side}</aside>
        <div className={s.view} ref={view} tabIndex={-1}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function SideBox({title, children}: {title: string; children: ReactNode}) {
  return (
    <section className={s.box}>
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  );
}

/** Yan bölmedeki "Diğer yerler" bağlantıları; menü gibi tek tıkla çalışır. */
export function Places({items}: {items: {icon: IconId; label: string; onOpen: () => void}[]}) {
  const t = useText('Explorer');
  return (
    <SideBox title={t('seeAlso')}>
      <ul className={s.places}>
        {items.map((item) => (
          <li key={item.label}>
            <button type="button" onClick={item.onOpen}>
              <Icon id={item.icon} size={20} />
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </SideBox>
  );
}

export type FileItem = {
  id: string;
  label: string;
  note?: string;
  badge?: string;
  icon?: IconId;
  thumb?: ReactNode;
  /** Simgenin üstüne konan küçük resim. */
  art?: ReactNode;
} & ({onOpen: () => void; href?: undefined} | {href: string; onOpen?: undefined});

export function Files({items, label}: {items: FileItem[]; label: string}) {
  const onOpenFile = useOpen();
  return (
    <ul className={s.files} aria-label={label}>
      {items.map((item) => {
        const inside = (
          <>
            <span className={item.thumb ? s.thumb : s.fileIcon}>
              {item.thumb ?? <Icon id={item.icon ?? 'folder'} size={item.art ? 76 : 48} />}
              {item.art}
            </span>
            <span className={s.fileName}>{item.label}</span>
            {item.note && <span className={s.fileNote}>{item.note}</span>}
            {item.badge && <span className={s.badge}>{item.badge}</span>}
          </>
        );
        return (
          <li key={item.id}>
            {item.href !== undefined ? (
              <a href={item.href} target="_blank" rel="noopener" className={s.file}>
                {inside}
              </a>
            ) : (
              <button type="button" className={s.file} {...onOpenFile(item.onOpen)}>
                {inside}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
