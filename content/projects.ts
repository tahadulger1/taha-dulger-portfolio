import type {Project} from './types';

export const projects: Project[] = [
  {
    id: 'giresun-yumurta-erp',
    name: {tr: 'Giresun Yumurta ERP', en: 'Giresun Yumurta ERP'},
    kind: {tr: 'İşletme yazılımı', en: 'Business software'},
    summary: {
      tr: 'Satış, tahsilat, stok ve cari takibini tek panelde toplayan, kullanımda olan sistem.',
      en: 'A live system that brings sales, payments, stock and customer accounts into one panel.'
    },
    story: {
      tr: 'Satış, tahsilat, stok ve cari hesapların hepsi tek panelde. Amaç basit: “Ben onu bir yere yazmıştım” cümlesini emekliye ayırmak. Şu anda kullanımda.',
      en: 'Sales, payments, stock and customer accounts, all in one panel. The goal is simple: retire the sentence “I wrote that down somewhere.” It is in use today.'
    },
    tech: {
      tr: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
      en: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL']
    },
    noLink: {
      tr: 'Kapalı sistem. Yumurtaların da özel hayatı var.',
      en: 'Private system. Eggs deserve privacy too.'
    },
    image: {
      src: '/images/giresun-yumurta-erp-demo.webp',
      alt: {
        tr: 'ERP genel bakış ekranı: satış, tahsilat, alacak ve stok kutuları. Bütün veriler uydurma.',
        en: 'ERP overview screen with sales, payments, receivables and stock panels. All data is made up.'
      },
      demo: true
    },
    status: 'done'
  },
  {
    id: 'dol-sef',
    name: {tr: 'Dol-Sef', en: 'Dol-Sef'},
    kind: {tr: 'Ekip projesi', en: 'Team project'},
    summary: {
      tr: 'Giresun dolmuş hatları, durakları ve sefer saatleri rehberi. Backend tarafını geliştirdim; araç konumları şimdilik simülasyon.',
      en: 'Minibus lines and timetables in Giresun. I built the backend; vehicle positions are simulated for now.'
    },
    story: {
      tr: 'Giresun’da hangi dolmuş nereden, kaçta geçiyor? Ekipçe bunun cevabını yazdık, backend bende. Haritadaki araçlar şimdilik simülasyon; durakta onlara bakıp bekleme.',
      en: 'Which minibus stops where in Giresun, and when? Our team wrote the answer, and the backend is mine. The vehicles on the map are simulated for now, so don’t wait at the stop for one.'
    },
    tech: {
      tr: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'React', 'Vite', 'Leaflet', 'Three.js'],
      en: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'React', 'Vite', 'Leaflet', 'Three.js']
    },
    url: 'https://giresun-dolmus-web.vercel.app',
    image: {
      src: '/images/dol-sef.webp',
      alt: {
        tr: 'Dol-Sef ana sayfası: “Ulaşım rehberi” başlığı ve iki dolmuş çizimi',
        en: 'Dol-Sef home page with the heading “Ulaşım rehberi” and two minibus illustrations'
      }
    },
    isNew: true,
    status: 'done'
  },
  {
    id: 'optimi-gg',
    name: {tr: 'Optimi.gg', en: 'Optimi.gg'},
    kind: {tr: 'Freelance', en: 'Freelance'},
    summary: {
      tr: 'Vue tabanlı espor platformunun Next.js mimarisine taşınması.',
      en: 'Migrating a Vue-based esports platform to a Next.js architecture.'
    },
    story: {
      tr: 'Bir espor platformunu Vue’dan Next.js’e taşıma işinde çalıştım. Ev taşımak gibi: koli çok, etiket az, sonunda her şey yerini buluyor.',
      en: 'I worked on moving an esports platform from Vue to Next.js. It is like moving house: many boxes, few labels, and in the end everything finds its place.'
    },
    tech: {tr: ['Next.js', 'React'], en: ['Next.js', 'React']},
    url: 'https://optimi.gg',
    pageShot: {src: '/images/optimi-gg-tam.webp', width: 1100, height: 2608},
    image: {
      src: '/images/optimi-gg.webp',
      alt: {
        tr: 'Optimi.gg ana sayfası: “Mücadele Seni Bekliyor!” başlığı ve oyun kapakları',
        en: 'Optimi.gg home page with the heading “Mücadele Seni Bekliyor!” and game covers'
      }
    },
    status: 'done'
  },
  {
    id: 'giresun-yumurta',
    name: {tr: 'Giresun Yumurta', en: 'Giresun Yumurta'},
    kind: {tr: 'Kurumsal site', en: 'Company website'},
    summary: {
      tr: 'Toptan yumurta dağıtan bir aile işletmesinin, ürünleri üç boyutlu gösteren web vitrini.',
      en: 'The web storefront of a family-run egg wholesaler, with products shown in 3D.'
    },
    story: {
      tr: 'Toptan yumurta dağıtan bir aile işletmesinin web vitrini. Viyolleri tarayıcıda tutup üç boyutlu çevirebiliyorsun. Bugüne kadar kırılan olmadı.',
      en: 'The web storefront of a family-run egg wholesaler. You can grab an egg tray and spin it in 3D, right in the browser. No eggs broken so far.'
    },
    tech: {tr: ['JavaScript', 'Vite', 'WebGL', 'GSAP'], en: ['JavaScript', 'Vite', 'WebGL', 'GSAP']},
    url: 'https://giresunyumurta.com',
    pageShot: {src: '/images/giresun-yumurta-tam.webp', width: 1100, height: 9420},
    image: {
      src: '/images/giresun-yumurta.webp',
      alt: {
        tr: 'Giresun Yumurta ana sayfası: “Otuz göz, tek adres.” başlığı, üç boyutlu viyol ve tavuk',
        en: 'Giresun Yumurta home page with the heading “Otuz göz, tek adres.”, a 3D egg tray and a hen'
      }
    },
    status: 'done'
  },
  {
    id: 'athletic-sport-center',
    name: {tr: 'Athletic Sport Center', en: 'Athletic Sport Center'},
    kind: {tr: 'Arayüz', en: 'User interface'},
    summary: {
      tr: 'Giresun’daki bir spor merkezi için mobil öncelikli tanıtım sitesi.',
      en: 'A mobile-first website for a gym in Giresun.'
    },
    story: {
      tr: 'Giresun’daki bir spor merkezinin sitesi. Hizmetler, fiyatlar, galeri ve eğitmenler tek sayfada, önce telefona göre tasarlandı. Kod benden, kaslar onlardan.',
      en: 'The website of a gym in Giresun. Services, prices, gallery and trainers on a single page, designed for phones first. Code by me, muscles by them.'
    },
    tech: {tr: ['HTML', 'CSS', 'JavaScript', 'Figma'], en: ['HTML', 'CSS', 'JavaScript', 'Figma']},
    url: 'https://athleticgiresun.netlify.app',
    image: {
      src: '/images/athletic-sport-center.webp',
      alt: {
        tr: 'Athletic Sport Center ana sayfası: koyu zeminde “Limitlerini zorla” başlığı',
        en: 'Athletic Sport Center home page with the heading “Limitlerini zorla” on a dark background'
      }
    },
    status: 'done'
  },
  {
    id: 'giresun-demo-siteler',
    name: {tr: 'Giresun işletme demoları', en: 'Giresun business demos'},
    kind: {tr: 'Demo çalışması', en: 'Demo work'},
    summary: {
      tr: 'Giresun’daki 20 işletmeye ayrı ayrı, üç boyutlu açılışlı demo web siteleri.',
      en: 'Separate demo websites for 20 businesses in Giresun, each with a 3D opening.'
    },
    story: {
      tr: 'Giresun’da 20 işletme için 20 ayrı demo site. Her birinin açılışında kaydırdıkça ilerleyen üç boyutlu bir sahne var. Yirmi açılış sahnesi demek, “bir tane daha yapayım” cümlesini yirmi kez kurmak demek.',
      en: 'Twenty separate demo sites for twenty businesses in Giresun. Each one opens with a 3D scene that moves as you scroll. Twenty opening scenes means saying “just one more” twenty times.'
    },
    tech: {
      tr: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind CSS'],
      en: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind CSS']
    },
    noLink: {tr: 'Demolar henüz yayında değil.', en: 'The demos are not online yet.'},
    cover: 'demos',
    isNew: true,
    status: 'done'
  },
  {
    id: 'akilli-gunluk',
    name: {tr: 'Akıllı Günlük', en: 'Akıllı Günlük (Smart Journal)'},
    kind: {tr: 'Bitirme projesi', en: 'Graduation project'},
    summary: {
      tr: 'Serbest yazıyı görev, not ve etkinliğe çeviren yapay zekâ destekli planlayıcı.',
      en: 'An AI-assisted planner that turns free-form writing into tasks, notes and events.'
    },
    story: {
      tr: '“Yarın üçte dişçi var, dönüşte ekmek al” yazıyorsun; o bunu bir etkinliğe ve bir göreve ayırıyor. Bitirme projemdi. Dişçiye gitmek hâlâ sana kalıyor.',
      en: 'You write “dentist at three tomorrow, buy bread on the way back” and it splits that into an event and a task. It was my graduation project. Going to the dentist is still on you.'
    },
    tech: {
      tr: ['Next.js', 'Prisma', 'SQLite', 'Gemini API'],
      en: ['Next.js', 'Prisma', 'SQLite', 'Gemini API']
    },
    noLink: {tr: 'Şu an yayında değil.', en: 'Not online at the moment.'},
    cover: 'planner',
    isNew: true,
    status: 'done'
  },
  {
    id: 'vrkonut',
    name: {tr: 'vrkonut', en: 'vrkonut'},
    kind: {tr: 'Devam ediyor', en: 'In progress'},
    summary: {
      tr: 'Konutları 3D ve VR ile gezdiren, geliştirme aşamasındaki proje.',
      en: 'A project in development for touring homes in 3D and VR.'
    },
    story: {
      tr: 'Evi görmek için şehrin öbür ucuna gitmeden, içini 3D ve VR ile gezmek için. Şu an hem ev hem proje kaba inşaat hâlinde.',
      en: 'For walking through a home in 3D and VR without crossing the whole city to see it. Right now both the house and the project are at the bare-concrete stage.'
    },
    tech: {tr: ['3D', 'VR'], en: ['3D', 'VR']},
    noLink: {tr: 'Henüz yayında değil.', en: 'Not online yet.'},
    cover: 'vr',
    status: 'inProgress'
  }
];

export const finishedProjects = projects.filter((p) => p.status === 'done');
export const ongoingProjects = projects.filter((p) => p.status === 'inProgress');
