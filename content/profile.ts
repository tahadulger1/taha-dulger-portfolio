import type {Locale, Localized} from './types';

export const profile = {
  name: 'Taha Dülger',
  role: {
    tr: 'Frontend odaklı yazılım geliştirici',
    en: 'Frontend-focused software developer'
  } satisfies Localized,
  location: {tr: 'Giresun, Türkiye', en: 'Giresun, Türkiye'} satisfies Localized,
  email: 'tahadulger10@gmail.com',
  github: {label: 'github.com/tahadulger1', url: 'https://github.com/tahadulger1'},
  linkedin: {
    label: 'linkedin.com/in/taha-dulger-71a906309',
    url: 'https://www.linkedin.com/in/taha-dulger-71a906309/'
  },
  /** Resmî özet: Hızlı CV ve arama motoru açıklaması. */
  summary: {
    tr: 'React ve Next.js ile hızlı, bakımı kolay web uygulamaları geliştiriyorum. Arayüzle başladım; bugün veri tabanından yayına kadar bir ürünün bütün adımlarında çalışıyorum.',
    en: 'I build fast, maintainable web applications with React and Next.js. I started with interfaces; today I work on every step of a product, from the database to deployment.'
  } satisfies Localized,
  /** Samimi anlatım: Hakkımda bölümü ve "Beni Oku.txt". */
  about: {
    tr: [
      'Merhaba, ben Taha. Ondokuz Mayıs Üniversitesi’nde Ön-Yüz Yazılım Geliştirme okudum, şimdi Giresun Yumurta’da yazılım geliştiriyorum. Evet, yumurta. Evet, yazılım.',
      'İşe arayüzle başladım. Sonra veri analizi, otomasyon ve sunucu tarafı da peşime takıldı. Artık bir işi tasarımından yayına kadar götürebiliyorum.'
    ],
    en: [
      'Hi, I’m Taha. I studied Front-End Software Development at Ondokuz Mayıs University and now I build software at Giresun Yumurta, an egg wholesaler. Yes, eggs. Yes, software.',
      'I started out with interfaces. Then data analysis, automation and servers followed me home. These days I can take a job from the first sketch all the way to deployment.'
    ]
  } satisfies Localized<string[]>,
  approach: {
    tr: 'Önce sorunu anlarım, sonra onu çözen en sade şeyi yaparım. Kodun altı ay sonra da okunabilmesi, bugün havalı görünmesinden önemli.',
    en: 'I understand the problem first, then build the simplest thing that solves it. Code that still reads well in six months beats code that looks clever today.'
  } satisfies Localized
};

export const lastUpdated: Localized = {tr: 'Aralık 2026', en: 'December 2026'};

/** `npm run assets` ile /cv sayfasından üretilir. */
export const cvFile = (locale: Locale) => `/files/Taha-Dulger-CV-${locale.toUpperCase()}.pdf`;
