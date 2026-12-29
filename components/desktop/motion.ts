export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

/** Pencerenin, görev çubuğundaki düğmesinin üstüne küçülmüş hâli. */
function atButton(win: HTMLElement, button: HTMLElement): Keyframe {
  const from = win.getBoundingClientRect();
  const to = button.getBoundingClientRect();
  return {
    transformOrigin: '0 0',
    transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`,
    opacity: 0.2,
    visibility: 'visible'
  };
}

const inPlace: Keyframe = {transformOrigin: '0 0', transform: 'none', opacity: 1, visibility: 'visible'};

export function flyFromButton(win: HTMLElement, button: HTMLElement | null) {
  if (!button || reducedMotion()) return;
  win.animate([atButton(win, button), inPlace], {duration: 220, easing: EASE});
}

export function flyToButton(win: HTMLElement, button: HTMLElement | null) {
  if (!button || reducedMotion()) return;
  win.animate([inPlace, atButton(win, button)], {duration: 200, easing: 'ease-in'});
}

export function resizeFrom(win: HTMLElement, before: DOMRect) {
  if (reducedMotion()) return;
  const after = win.getBoundingClientRect();
  const box = (r: DOMRect): Keyframe => ({
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`
  });
  win.animate([box(before), box(after)], {duration: 180, easing: EASE});
}

/** Messenger titreşimi. */
export function shake(win: HTMLElement | null) {
  if (!win || reducedMotion()) return;
  const offsets = [0, -9, 8, -7, 7, -5, 4, -2, 0];
  win.animate(
    offsets.map((x, i) => ({transform: `translate(${x}px, ${i % 2 ? 4 : -4}px)`})),
    {duration: 450, easing: 'linear'}
  );
}

export function vanish(win: HTMLElement | null, done: () => void) {
  if (!win || reducedMotion()) return done();
  win
    .animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'scale(0.96)'}], {
      duration: 120,
      easing: 'ease-in',
      fill: 'forwards'
    })
    .finished.then(done, done);
}
