import {createContext, useCallback, useContext} from 'react';
import {projects} from '@/content';
import type {AppId} from './registry';
import {useLocale, useText} from './text';
import type {WallpaperId} from './Wallpaper';

export type DesktopApi = {
  /** `path` pencerenin içinde açılacak yerdir, ör. `openApp('projects', 'dol-sef')`. */
  openApp: (id: AppId, path?: string) => void;
  /** Her pencerenin içinde bulunduğu yer; boş metin başlangıç görünümüdür. */
  paths: Partial<Record<AppId, string>>;
  /** Pencereyi öne getirmeden içindeki yeri değiştirir. */
  setPath: (id: AppId, path: string) => void;
  goToWeb: () => void;
  /** Şaka ekranını açar. */
  crash: () => void;
  wallpaper: WallpaperId;
  setWallpaper: (id: WallpaperId) => void;
};

export const DesktopContext = createContext<DesktopApi | null>(null);

export function useDesktop() {
  const api = useContext(DesktopContext);
  if (!api) throw new Error('useDesktop yalnızca masaüstü içinde kullanılabilir');
  return api;
}

export function usePath(id: AppId) {
  const {paths, setPath} = useDesktop();
  const go = useCallback((path: string) => setPath(id, path), [id, setPath]);
  return [paths[id] ?? '', go] as const;
}

/** Pencere başlığı; içinde bir proje açıksa onun adıyla birlikte. */
export function useWindowTitle() {
  const names = useText('Apps');
  const locale = useLocale();
  const {paths} = useDesktop();
  return (id: AppId) => {
    const project = projects.find((p) => p.id === paths[id]);
    return project ? `${project.name[locale]} - ${names(id)}` : names(id);
  };
}
