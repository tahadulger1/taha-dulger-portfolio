export type Locale = 'tr' | 'en';

/** Aynı metnin iki dildeki hâli. */
export type Localized<T = string> = Record<Locale, T>;

export type CoverId = 'planner' | 'vr' | 'demos';

export type Project = {
  id: string;
  name: Localized;
  kind: Localized;
  /** Tek cümle; kartlarda ve Hızlı CV'de kullanılır. */
  summary: Localized;
  /** Samimi anlatım; telefonda ve "Proje Hakkında.txt" içinde kullanılır. */
  story: Localized;
  tech: Localized<string[]>;
  url?: string;
  /** Bağlantı yoksa ziyaretçiye söylenecek sebep. */
  noLink?: Localized;
  /**
   * Masaüstündeki tarayıcıda gösterilecek tam sayfa görüntüsü. Yalnızca pencere içinde
   * açılmaya izin vermeyen siteler için; yoksa `url` canlı açılır.
   */
  pageShot?: {src: string; width: number; height: number};
  /** Ekran görüntüsü varsa `image` (`demo`: içindeki veri uydurma), yoksa temsilî çizim için `cover`. */
  image?: {src: string; alt: Localized; demo?: boolean};
  cover?: CoverId;
  isNew?: boolean;
  status: 'done' | 'inProgress';
};

export type Experience = {
  id: string;
  place: Localized;
  role: Localized;
  period: Localized;
  summary: Localized;
};

export type Education = {
  id: string;
  title?: Localized;
  place: Localized;
  period?: string;
  grade?: Localized;
  note: Localized;
  type: 'school' | 'program';
};

export type SkillGroup = {
  id: string;
  title: Localized;
  items: Localized<string[]>;
};
