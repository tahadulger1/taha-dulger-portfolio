import {useEffect, useRef, type KeyboardEvent} from 'react';

const ITEMS = '[role=menuitem], [role=menuitemcheckbox]';

/** Açılır menüler için ortak davranış: ilk öğeye odak, oklarla gezinme, dışarı tıklayınca kapanma. */
export function useMenu<T extends HTMLElement>(onClose: () => void, ignore?: string) {
  const ref = useRef<T>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    ref.current?.querySelector<HTMLElement>(ITEMS)?.focus({preventScroll: true});
    const outside = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (ref.current?.contains(target) || (ignore && target.closest(ignore))) return;
      close.current();
    };
    document.addEventListener('pointerdown', outside, true);
    return () => document.removeEventListener('pointerdown', outside, true);
  }, [ignore]);

  const onKeyDown = (event: KeyboardEvent) => {
    const items = Array.from(ref.current?.querySelectorAll<HTMLElement>(ITEMS) ?? []);
    const at = items.indexOf(document.activeElement as HTMLElement);
    const go = {ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1}[event.key];
    if (go !== undefined) {
      event.preventDefault();
      items[(go + items.length) % items.length]?.focus();
    } else if (event.key === 'Tab') {
      close.current();
    }
  };

  return {ref, onKeyDown};
}
