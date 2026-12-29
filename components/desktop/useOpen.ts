import {useRef, type MouseEvent, type PointerEvent} from 'react';

/** Simgeler fareyle çift tıkta; klavye (detail 0) ve dokunmayla tek seferde açılır. */
export function useOpen() {
  const pointer = useRef('mouse');
  return (open: () => void) => ({
    onPointerDown: (event: PointerEvent) => {
      pointer.current = event.pointerType;
    },
    onDoubleClick: () => {
      if (pointer.current === 'mouse') open();
    },
    onClick: (event: MouseEvent) => {
      if (event.detail === 0 || pointer.current !== 'mouse') open();
    }
  });
}
