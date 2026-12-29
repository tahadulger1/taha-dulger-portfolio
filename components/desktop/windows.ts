import type {AppId} from './registry';

export type Rect = {x: number; y: number; w: number; h: number};
export type Area = {w: number; h: number};

export type Win = {
  id: AppId;
  rect: Rect;
  minimized: boolean;
  maximized: boolean;
};

export type WindowsState = {
  /** Görev çubuğundaki sıra: açılış sırası. */
  windows: Win[];
  /** Alttan üste doğru. */
  stack: AppId[];
};

export type WindowsAction =
  | {type: 'open'; id: AppId; size: Area; area: Area}
  | {type: 'close' | 'focus' | 'minimize' | 'toggleMaximize'; id: AppId}
  | {type: 'setRect'; id: AppId; rect: Rect}
  | {type: 'minimizeAll'}
  | {type: 'fit'; area: Area};

export const MIN_SIZE: Area = {w: 300, h: 200};
export const TITLE_HEIGHT = 34;
/** Pencere kenardan taşınca görünür kalması gereken pay. Solda üç düğme de bu paya dahil. */
const GRAB = {left: 200, right: 120};

/** Soldaki masaüstü simgelerinin sayısı (registry.ts, desktopApps). */
const ICON_COUNT = 9;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

export function clampPosition(rect: Rect, area: Area): Rect {
  return {
    ...rect,
    x: clamp(rect.x, GRAB.left - rect.w, area.w - GRAB.right),
    y: clamp(rect.y, 0, area.h - TITLE_HEIGHT)
  };
}

function place(size: Area, area: Area, index: number): Rect {
  const w = Math.min(size.w, area.w - 16);
  const h = Math.min(size.h, area.h - 16);
  const step = (index % 6) * 28;
  // Soldaki simge sütunları açıkta kalsın (ölçüler desktop.module.css'teki .icons ile aynı).
  const iconRows = Math.max(1, Math.floor((area.h - 24) / 90));
  const icons = 12 + Math.ceil(ICON_COUNT / iconRows) * 116;
  const x = Math.max(icons, (area.w - w) / 2 - 20) + step;
  const y = Math.max(16, (area.h - h) / 3) + step;
  return {x: clamp(x, 8, area.w - w - 8), y: clamp(y, 8, area.h - h - 8), w, h};
}

const raise = (stack: AppId[], id: AppId) => [...stack.filter((other) => other !== id), id];

const patch = (state: WindowsState, id: AppId, change: Partial<Win>): Win[] =>
  state.windows.map((win) => (win.id === id ? {...win, ...change} : win));

export const activeWindow = ({windows, stack}: WindowsState): AppId | undefined =>
  [...stack].reverse().find((id) => !windows.find((win) => win.id === id)?.minimized);

export function windowsReducer(state: WindowsState, action: WindowsAction): WindowsState {
  switch (action.type) {
    case 'open': {
      const exists = state.windows.some((win) => win.id === action.id);
      return {
        windows: exists
          ? patch(state, action.id, {minimized: false})
          : [
              ...state.windows,
              {
                id: action.id,
                rect: place(action.size, action.area, state.windows.length),
                minimized: false,
                maximized: false
              }
            ],
        stack: raise(state.stack, action.id)
      };
    }
    case 'close':
      return {
        windows: state.windows.filter((win) => win.id !== action.id),
        stack: state.stack.filter((id) => id !== action.id)
      };
    case 'focus':
      if (activeWindow(state) === action.id) return state;
      return {windows: patch(state, action.id, {minimized: false}), stack: raise(state.stack, action.id)};
    case 'minimize':
      return {...state, windows: patch(state, action.id, {minimized: true})};
    case 'minimizeAll':
      return {...state, windows: state.windows.map((win) => ({...win, minimized: true}))};
    case 'toggleMaximize':
      return {
        windows: state.windows.map((win) => (win.id === action.id ? {...win, maximized: !win.maximized} : win)),
        stack: raise(state.stack, action.id)
      };
    case 'setRect':
      return {...state, windows: patch(state, action.id, {rect: action.rect})};
    case 'fit':
      return {
        ...state,
        windows: state.windows.map((win) => {
          const w = Math.min(win.rect.w, Math.max(MIN_SIZE.w, action.area.w - 16));
          const h = Math.min(win.rect.h, Math.max(MIN_SIZE.h, action.area.h - 16));
          return {...win, rect: clampPosition({...win.rect, w, h}, action.area)};
        })
      };
  }
}
