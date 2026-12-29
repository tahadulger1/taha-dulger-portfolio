import type {Localized} from './types';

/** Geri Dönüşüm Kutusu: bir hevesle başlayıp bir iki günde bırakılan fikirler. */
export type Idea = {id: string; name: string; note: Localized};

export const ideas: Idea[] = [
  {
    id: 'yapay-itiraf',
    name: 'Yapay İtiraf',
    note: {
      tr: 'İtiraf ediyorum: hevesti, geçti.',
      en: 'I confess: it was a passing craze, and it passed.'
    }
  },
  {
    id: 'brandframe-ai',
    name: 'BrandFrameAI',
    note: {
      tr: 'Zekâsı yapaydı, hevesi gerçekti. İkisi de iki gün dayandı.',
      en: 'The intelligence was artificial, the excitement was real. Both lasted two days.'
    }
  },
  {
    id: 'zuzu-stories',
    name: 'Zuzu Stories',
    note: {
      tr: 'Hikâyesi kısa: bir varmış, iki gün sonra yokmuş.',
      en: 'It’s a short story: once upon a time, for about two days.'
    }
  }
];
