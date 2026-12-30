import {useEffect, useRef, useState} from 'react';
import {session} from '@/lib/storage';
import {useDesktop} from './context';
import {play} from './sound';
import {useText} from './text';
import s from './extras.module.css';

const START_KEY = 'masa7:session-start';
const ASKED_KEY = 'masa7:time-asked';
const LIMIT_MS = 5 * 60_000;

function sessionStart() {
  const saved = Number(session.get(START_KEY));
  if (saved > 0 && saved <= Date.now()) return saved;
  const now = Date.now();
  session.set(START_KEY, String(now));
  return now;
}

const clock = (ms: number) => {
  const total = Math.floor(ms / 1000);
  const parts = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60];
  return (parts[0] ? parts : parts.slice(1)).map((n) => String(n).padStart(2, '0')).join(':');
};

/** Kafenin süre sayacı. Beşinci dakikada bir kez sorar, hiçbir şeyi kilitlemez. */
export default function CafeTimer({onHide, onPanel}: {onHide: () => void; onPanel: (open: boolean) => void}) {
  const t = useText('Timer');
  const {openApp} = useDesktop();
  const [start] = useState(sessionStart);
  const [spent, setSpent] = useState(() => Date.now() - start);
  const [panel, setPanel] = useState<'closed' | 'status' | 'timeUp' | 'extended'>('closed');
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setSpent(Date.now() - start), 1000);
    return () => window.clearInterval(timer);
  }, [start]);

  const due = spent >= LIMIT_MS;
  useEffect(() => {
    if (!due || session.get(ASKED_KEY)) return;
    session.set(ASKED_KEY, '1');
    setPanel('timeUp');
    play('message');
  }, [due]);

  const open = panel !== 'closed';
  useEffect(() => {
    onPanel(open);
    return () => onPanel(false);
  }, [open, onPanel]);

  const close = () => {
    setPanel('closed');
    button.current?.focus();
  };

  const minutes = String(Math.floor(spent / 60_000));

  return (
    <div
      className={s.timer}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        event.preventDefault();
        close();
      }}
    >
      <button
        ref={button}
        type="button"
        className={s.timerButton}
        aria-label={t('button', {time: clock(spent)})}
        aria-expanded={open}
        title={t('title')}
        onClick={() => setPanel(open ? 'closed' : 'status')}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="11" r="7" />
          <path d="M10 7v4l3 2M8 1.500h4" />
        </svg>
        {clock(spent)}
      </button>
      <div role="status">
        {open && (
          <div className={s.panel}>
            <h2>{t(`${panel}.title`)}</h2>
            <p>{t(`${panel}.text`, {minutes})}</p>
            <div>
              {panel === 'timeUp' ? (
                <button type="button" onClick={() => setPanel('extended')}>
                  {t('extend')}
                </button>
              ) : (
                <button type="button" onClick={close}>
                  {t('ok')}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setPanel('closed');
                  openApp('messenger');
                }}
              >
                {t('write')}
              </button>
              <button type="button" className={s.quiet} onClick={onHide}>
                {t('hide')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
