'use client';

import {useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode} from 'react';
import type {Locale} from '@/content';
import {applyMode, changeMode, detectMode, hasBooted, markBooted, onModeChange, type Mode} from '@/lib/mode';

type DesktopComponent = ComponentType<{locale: Locale; messages: Record<string, unknown>}>;
type Loaded = {Desktop: DesktopComponent; messages: Record<string, unknown>};

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Yükleme çubuğu 1,7 sn'de dolar (bkz. globals.css); toplam açılış 3 sn'yi geçmez. */
const BOOT_MS = 1700;
const LEAVE_MS = 450;

/**
 * Web sayfasını ve kafe ekranını sarar. PC modunda masaüstü kodunu ayrı bir
 * parça olarak indirir; telefon bu parçayı hiç istemez.
 */
export default function ModeGate({
  locale,
  cafe,
  skipLabel,
  children
}: {
  locale: Locale;
  cafe: ReactNode;
  skipLabel: string;
  children: ReactNode;
}) {
  const [mode, setMode] = useState<Mode | null>(null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [bootOver, setBootOver] = useState(false);
  const [cafeGone, setCafeGone] = useState(false);
  const pendingHash = useRef<string | undefined>(undefined);

  useIsomorphicLayoutEffect(() => {
    const enter = (next: Mode) => {
      applyMode(next);
      setMode(next);
      if (next === 'pc') {
        const booted = hasBooted();
        setBootOver(booted);
        setCafeGone(booted);
        window.scrollTo({top: 0, behavior: 'instant'});
      }
    };
    enter(detectMode());
    const stop = onModeChange(({mode: next, hash}) => {
      pendingHash.current = hash;
      enter(next);
    });
    return () => {
      stop();
      applyMode('web');
    };
  }, []);

  // Web sayfasına belirli bir bölümden dönülüyorsa oraya kaydır.
  useEffect(() => {
    if (mode !== 'web' || !pendingHash.current) return;
    document.getElementById(pendingHash.current)?.scrollIntoView();
    pendingHash.current = undefined;
  }, [mode]);

  useEffect(() => {
    if (mode !== 'pc' || loaded) return;
    let cancelled = false;
    Promise.all([import('./desktop/Desktop'), import(`../messages/desktop/${locale}.json`)])
      .then(([desktop, messages]) => {
        if (!cancelled) setLoaded({Desktop: desktop.default, messages: messages.default});
      })
      // Parça inmezse ziyaretçi yükleme ekranında kalmasın.
      .catch(() => !cancelled && changeMode('web', {remember: false}));
    return () => {
      cancelled = true;
    };
  }, [mode, loaded, locale]);

  const skip = useCallback(() => setBootOver(true), []);

  useEffect(() => {
    if (mode !== 'pc' || bootOver) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(skip, calm ? 900 : BOOT_MS);
    window.addEventListener('keydown', skip);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', skip);
    };
  }, [mode, bootOver, skip]);

  const running = mode === 'pc' && bootOver && loaded !== null;

  useEffect(() => {
    if (!running || cafeGone) return;
    markBooted();
    const timer = window.setTimeout(() => setCafeGone(true), LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [running, cafeGone]);

  return (
    <>
      <div className="web-view">{children}</div>
      {mode !== 'web' && (
        <div className="pc-view">
          {running && <loaded.Desktop locale={locale} messages={loaded.messages} />}
          {!(running && cafeGone) && (
            <div className="cafe-layer" data-leaving={running || undefined} onClick={skip}>
              {cafe}
              <button type="button" className="cafe-skip">
                {skipLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
