import type {ComponentType} from 'react';
import ReadMe from './apps/ReadMe';
import {
  ComputerSoon,
  DocumentsSoon,
  EggFieldSoon,
  InternetSoon,
  MessengerSoon,
  PicturesSoon,
  ProjectsSoon,
  RecycleSoon
} from './apps/ComingSoon';
import WallpaperPicker from './apps/WallpaperPicker';
import type {IconId} from './icons';

type AppDefinition = {icon: IconId; size: {w: number; h: number}; Content: ComponentType};

/** Her programın adı `messages/desktop/*.json` içindeki Apps altında durur. */
export const apps = {
  readme: {icon: 'readme', size: {w: 640, h: 650}, Content: ReadMe},
  projects: {icon: 'projects', size: {w: 480, h: 330}, Content: ProjectsSoon},
  pictures: {icon: 'pictures', size: {w: 480, h: 330}, Content: PicturesSoon},
  documents: {icon: 'documents', size: {w: 480, h: 330}, Content: DocumentsSoon},
  computer: {icon: 'computer', size: {w: 480, h: 330}, Content: ComputerSoon},
  internet: {icon: 'internet', size: {w: 480, h: 330}, Content: InternetSoon},
  messenger: {icon: 'messenger', size: {w: 480, h: 330}, Content: MessengerSoon},
  eggfield: {icon: 'eggfield', size: {w: 480, h: 330}, Content: EggFieldSoon},
  recycle: {icon: 'recycle', size: {w: 480, h: 330}, Content: RecycleSoon},
  wallpaper: {icon: 'wallpaper', size: {w: 520, h: 450}, Content: WallpaperPicker}
} satisfies Record<string, AppDefinition>;

export type AppId = keyof typeof apps;

/** Masaüstünde soldan sütun hâlinde dizilenler; Hızlı CV ayrı, sağ üstte. */
export const desktopApps: AppId[] = [
  'readme',
  'projects',
  'pictures',
  'documents',
  'computer',
  'internet',
  'messenger',
  'eggfield',
  'recycle'
];
