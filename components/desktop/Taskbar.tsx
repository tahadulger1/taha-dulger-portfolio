import {useLocale, useText} from './text';
import {useEffect, useState, type Dispatch} from 'react';
import {profile, type Locale} from '@/content';
import {Link} from '@/i18n/routing';
import {Avatar} from '../retro/art';
import CafeTimer from './CafeTimer';
import {useDesktop, useWindowTitle} from './context';
import {Icon} from './icons';
import {apps, type AppId} from './registry';
import {setSoundOn, soundOn} from './sound';
import {useMenu} from './useMenu';
import type {Win, WindowsAction} from './windows';
import s from './desktop.module.css';

function Clock() {
  const locale = useLocale();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <time className={s.clock} title={now.toLocaleDateString(locale, {dateStyle: 'full'})}>
      {now.toLocaleTimeString(locale, {hour: '2-digit', minute: '2-digit', hour12: false})}
    </time>
  );
}

function SoundToggle() {
  const t = useText('Taskbar');
  const [on, setOn] = useState(soundOn);
  const label = t(on ? 'soundOff' : 'soundOn');

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        setSoundOn(!on);
        setOn(!on);
      }}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2 7.500h3.500L10 3.500v13l-4.500-4H2Z" fill="currentColor" />
        {on ? <path d="M12.500 7q2 3 0 6M15 4.500q4 5.500 0 11" /> : <path d="m13 7.500 5 5M18 7.500l-5 5" />}
      </svg>
    </button>
  );
}

const left: AppId[] = ['readme', 'projects', 'pictures', 'internet', 'messenger', 'eggfield'];
const right: AppId[] = ['documents', 'computer', 'recycle', 'wallpaper'];

function StartMenu({onClose}: {onClose: () => void}) {
  const t = useText('Start');
  const names = useText('Apps');
  const desktop = useText('Desktop');
  const locale = useLocale();
  const {openApp, goToWeb} = useDesktop();
  const {ref, onKeyDown} = useMenu<HTMLDivElement>(onClose, '#start-button');

  const item = (id: AppId) => (
    <button
      key={id}
      type="button"
      role="menuitem"
      onClick={() => {
        onClose();
        openApp(id);
      }}
    >
      <Icon id={apps[id].icon} size={28} />
      {names(id)}
    </button>
  );

  return (
    <div ref={ref} role="menu" id="start-menu" aria-label={t('label')} className={s.start} onKeyDown={onKeyDown}>
      <div className={s.startHead} role="presentation">
        <Avatar />
        <p>
          <b>{profile.name}</b>
          {t('greeting')}
        </p>
      </div>
      <div className={s.startBody} role="presentation">
        <div role="presentation">{left.map(item)}</div>
        <div role="presentation">
          {right.map(item)}
          <a
            role="menuitem"
            href={locale === 'tr' ? '/cv' : '/en/cv'}
            target="_blank"
            rel="noopener"
            onClick={onClose}
            className={s.startCv}
          >
            <Icon id="cv" size={28} />
            {names('cv')}
          </a>
        </div>
      </div>
      <div className={s.startFoot} role="presentation">
        <button type="button" role="menuitem" onClick={() => goToWeb()}>
          <Icon id="web" size={24} />
          <span>
            {t('leave')} ({desktop('webVersion')})
          </span>
        </button>
      </div>
    </div>
  );
}

export default function Taskbar({
  windows,
  active,
  startOpen,
  setStartOpen,
  dispatch,
  timer,
  onHideTimer,
  onTimerPanel
}: {
  windows: Win[];
  active?: AppId;
  startOpen: boolean;
  setStartOpen: (open: boolean) => void;
  dispatch: Dispatch<WindowsAction>;
  timer: boolean;
  onHideTimer: () => void;
  onTimerPanel: (open: boolean) => void;
}) {
  const t = useText('Taskbar');
  const title = useWindowTitle();
  const locale = useLocale();
  const other: Locale = locale === 'tr' ? 'en' : 'tr';

  return (
    <footer className={s.taskbar} aria-label={t('label')}>
      {startOpen && <StartMenu onClose={() => setStartOpen(false)} />}
      <button
        type="button"
        id="start-button"
        className={s.startButton}
        aria-haspopup="menu"
        aria-expanded={startOpen}
        aria-controls={startOpen ? 'start-menu' : undefined}
        onClick={() => setStartOpen(!startOpen)}
      >
        <Icon id="egg" size={26} />
        {t('start')}
      </button>
      <ul className={s.tasks} aria-label={t('windows')}>
        {windows.map((win) => (
          <li key={win.id}>
            <button
              type="button"
              id={`task-${win.id}`}
              aria-pressed={active === win.id}
              onClick={() => dispatch({type: active === win.id ? 'minimize' : 'focus', id: win.id})}
            >
              <Icon id={apps[win.id].icon} size={20} />
              <span>{title(win.id)}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className={s.tray}>
        {timer && <CafeTimer onHide={onHideTimer} onPanel={onTimerPanel} />}
        <SoundToggle />
        <Link href="/" locale={other} hrefLang={other} aria-label={`${locale.toUpperCase()}, ${t('language')}`} title={t('language')}>
          {locale.toUpperCase()}
        </Link>
        <Clock />
      </div>
    </footer>
  );
}
