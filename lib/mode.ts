/**
 * Sitenin iki görünümü var: `web` (telefon, arama motorları) ve `pc` (masaüstü).
 * Sunucu her zaman `web` üretir; tarayıcıda hangisinin gösterileceğine burası karar verir.
 */
export type Mode = 'web' | 'pc';

export const MODE_KEY = 'masa7:mode';
export const BOOT_KEY = 'masa7:booted';
const EVENT = 'masa7:mode-change';
const PC_QUERY = '(min-width: 1024px) and (pointer: fine)';

export type ModeChange = {mode: Mode; hash?: string};

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Depolama engelli: seçim yalnızca bu sayfa için geçerli olur.
  }
}

export function detectMode(): Mode {
  const saved = read(MODE_KEY);
  if (saved === 'web' || saved === 'pc') return saved;
  return window.matchMedia(PC_QUERY).matches ? 'pc' : 'web';
}

export const hasBooted = () => read(BOOT_KEY) === '1';
export const markBooted = () => write(BOOT_KEY, '1');

/** Görünümü değiştirir. `remember` kapalıysa seçim sonraki ziyarete taşınmaz. */
export function changeMode(mode: Mode, {hash, remember = true}: {hash?: string; remember?: boolean} = {}) {
  if (remember) write(MODE_KEY, mode);
  window.dispatchEvent(new CustomEvent<ModeChange>(EVENT, {detail: {mode, hash}}));
}

export function onModeChange(listener: (change: ModeChange) => void) {
  const handler = (event: Event) => listener((event as CustomEvent<ModeChange>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

/** <html> üzerindeki işaretleri ve (telefonda PC sürümü istenirse) sayfa genişliğini ayarlar. */
export function applyMode(mode: Mode) {
  const root = document.documentElement;
  root.dataset.mode = mode;
  if (hasBooted()) root.dataset.boot = 'done';
  const viewport = document.querySelector<HTMLMetaElement>('meta[name=viewport]');
  if (viewport) {
    viewport.content =
      mode === 'pc' && window.screen.width < 1024 ? 'width=1024' : 'width=device-width, initial-scale=1';
  }
}

/** Sayfa çizilmeden önce çalışır; yukarıdaki mantığın bağımsız, küçük hâli. */
export const modeScript = `(function(){var r=document.documentElement,m,b;try{m=localStorage.getItem('${MODE_KEY}');b=localStorage.getItem('${BOOT_KEY}')}catch(e){}if(m!=='web'&&m!=='pc')m=matchMedia('${PC_QUERY}').matches?'pc':'web';r.dataset.mode=m;if(b==='1')r.dataset.boot='done';if(m==='pc'&&screen.width<1024){var v=document.querySelector('meta[name=viewport]');if(v)v.content='width=1024'}})()`;
