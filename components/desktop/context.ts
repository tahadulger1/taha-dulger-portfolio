import {createContext, useContext} from 'react';
import type {AppId} from './registry';
import type {WallpaperId} from './Wallpaper';

export type DesktopApi = {
  openApp: (id: AppId) => void;
  /** Web sayfası görünümüne geçer; `section` verilirse o bölüme iner. */
  goToWeb: (section?: string) => void;
  wallpaper: WallpaperId;
  setWallpaper: (id: WallpaperId) => void;
};

export const DesktopContext = createContext<DesktopApi | null>(null);

export function useDesktop() {
  const api = useContext(DesktopContext);
  if (!api) throw new Error('useDesktop yalnızca masaüstü içinde kullanılabilir');
  return api;
}
