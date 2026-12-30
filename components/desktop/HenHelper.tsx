import {useCallback, useEffect, useRef, useState} from 'react';
import Hen from './Hen';
import type {AppId} from './registry';
import {useText} from './text';
import type {Area, Win} from './windows';
import s from './extras.module.css';

const FIRST_MS = 20_000;
const EVERY_MS = 60_000;
const STAY_MS = 9_000;
/** Tavuğun ve balonunun kapladığı köşe. */
const CORNER = {w: 362, h: 150};

const general = ['tea', 'wallpaper', 'bin', 'eggs', 'shake', 'author', 'file'] as const;
const about: AppId[] = ['projects', 'documents', 'computer', 'internet', 'messenger', 'eggfield', 'recycle'];

const covers = (area: Area) => (win: Win) =>
  !win.minimized &&
  (win.maximized || (win.rect.x + win.rect.w > area.w - CORNER.w && win.rect.y + win.rect.h > area.h - CORNER.h));

/**
 * Köşede duran tavuk. Pencerelerin arkasında kalır; bulunduğu köşe
 * örtülüyken kendiliğinden konuşmaz, yani içeriğin önüne hiç geçmez.
 */
export default function HenHelper({
  windows,
  active,
  area,
  quiet,
  onDismiss
}: {
  windows: Win[];
  active?: AppId;
  area: Area;
  /** Başka bir balon açıkken susar. */
  quiet: boolean;
  onDismiss: () => void;
}) {
  const t = useText('Hen');
  const [line, setLine] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const next = useRef(0);
  const lastTopic = useRef<AppId | undefined>(undefined);

  const pick = useCallback(() => {
    const topic = about.find((id) => id === active);
    // Açık pencereyle ilgili sözü bir kez söyler, sonra genel sözlere döner.
    if (topic && lastTopic.current !== topic) {
      lastTopic.current = topic;
      return `about.${topic}`;
    }
    return `general.${general[next.current++ % general.length]}`;
  }, [active]);

  const blocked = quiet || windows.some(covers(area));
  const latest = useRef({blocked, pick});
  latest.current = {blocked, pick};

  useEffect(() => {
    if (line) return;
    const speak = () => {
      if (latest.current.blocked || document.hidden) return;
      setAsked(false);
      setLine(latest.current.pick());
    };
    const spoken = next.current > 0 || lastTopic.current;
    const timer = window.setInterval(speak, spoken ? EVERY_MS : FIRST_MS);
    return () => window.clearInterval(timer);
  }, [line]);

  useEffect(() => {
    if (!line || hovered) return;
    const timer = window.setTimeout(() => setLine(null), STAY_MS);
    return () => window.clearTimeout(timer);
  }, [line, hovered]);

  return (
    <aside
      className={s.helper}
      aria-label={t('label')}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* Kendi kendine konuşunca ekran okuyucuyu bölmez; tıklanınca okunur. */}
      <div aria-live={asked ? 'polite' : 'off'}>
        {line && !quiet && (
          <div className={s.bubble}>
            <p>{t(line)}</p>
            <button type="button" onClick={onDismiss} title={t('dismissNote')}>
              {t('dismiss')}
            </button>
          </div>
        )}
      </div>
      <button
        type="button"
        className={s.hen}
        aria-label={t('talk')}
        title={t('talk')}
        onClick={() => {
          setAsked(true);
          setLine(pick());
        }}
      >
        <Hen />
      </button>
    </aside>
  );
}
