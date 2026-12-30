import type {ComponentType} from 'react';
import Computer from './apps/Computer';
import Documents from './apps/Documents';
import EggField from './apps/EggField';
import Internet from './apps/Internet';
import Messenger from './apps/Messenger';
import Notepad from './apps/Notepad';
import Pictures from './apps/Pictures';
import Projects from './apps/Projects';
import ReadMe from './apps/ReadMe';
import Recycle from './apps/Recycle';
import WallpaperPicker from './apps/WallpaperPicker';
import type {IconId} from './icons';

type AppDefinition = {icon: IconId; size: {w: number; h: number}; Content: ComponentType};

/** Her programın adı `messages/desktop/*.json` içindeki Apps altında durur. */
export const apps = {
  readme: {icon: 'readme', size: {w: 640, h: 650}, Content: ReadMe},
  projects: {icon: 'projects', size: {w: 760, h: 570}, Content: Projects},
  pictures: {icon: 'pictures', size: {w: 760, h: 580}, Content: Pictures},
  documents: {icon: 'documents', size: {w: 760, h: 540}, Content: Documents},
  computer: {icon: 'computer', size: {w: 640, h: 620}, Content: Computer},
  internet: {icon: 'internet', size: {w: 980, h: 660}, Content: Internet},
  messenger: {icon: 'messenger', size: {w: 480, h: 620}, Content: Messenger},
  eggfield: {icon: 'eggfield', size: {w: 450, h: 590}, Content: EggField},
  recycle: {icon: 'recycle', size: {w: 600, h: 470}, Content: Recycle},
  notepad: {icon: 'readme', size: {w: 540, h: 430}, Content: Notepad},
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
