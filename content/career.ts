import type {Education, Experience, SkillGroup} from './types';

export const experience: Experience[] = [
  {
    id: 'giresun-yumurta',
    place: {tr: 'Giresun Yumurta', en: 'Giresun Yumurta'},
    role: {tr: 'Yazılım Geliştirici', en: 'Software Developer'},
    period: {tr: 'Haziran 2025 – devam ediyor', en: 'June 2025 – present'},
    summary: {
      tr: 'İşletmenin ERP sistemini ve web sitesini geliştiriyorum.',
      en: 'I develop the company’s ERP system and website.'
    }
  },
  {
    id: 'optimi-gg',
    place: {tr: 'Optimi.gg', en: 'Optimi.gg'},
    role: {tr: 'Freelance Front-end Developer', en: 'Freelance Front-end Developer'},
    period: {tr: 'Ocak – Mart 2026', en: 'January – March 2026'},
    summary: {
      tr: 'Vue tabanlı platformun Next.js mimarisine taşınmasında çalıştım.',
      en: 'I worked on migrating the Vue-based platform to a Next.js architecture.'
    }
  },
  {
    id: 'omu-bilgi-islem',
    place: {tr: 'OMÜ Bilgi İşlem Daire Başkanlığı', en: 'Ondokuz Mayıs University, IT Department'},
    role: {tr: 'Öğrenci çalışan', en: 'Student employee'},
    period: {tr: 'Ocak 2026', en: 'January 2026'},
    summary: {
      tr: 'Üniversitenin bilgi işlem biriminde öğrenci olarak görev aldım.',
      en: 'I worked in the university’s IT department as a student.'
    }
  },
  {
    id: '2324co-media',
    place: {tr: '2324.co Media', en: '2324.co Media'},
    role: {tr: 'Stajyer', en: 'Intern'},
    period: {tr: 'Temmuz – Ağustos 2025', en: 'July – August 2025'},
    summary: {
      tr: 'Sosyal medya, fotoğraf ve video çekimi, katalog ve pano tasarımı.',
      en: 'Social media, photo and video shoots, catalogue and billboard design.'
    }
  }
];

export const education: Education[] = [
  {
    id: 'aof-ybs',
    type: 'school',
    title: {tr: 'Yönetim Bilişim Sistemleri (lisans, DGS ile)', en: 'Management Information Systems (bachelor’s, via the DGS transfer exam)'},
    place: {tr: 'Açıköğretim Fakültesi (AÖF)', en: 'Open Education Faculty (AÖF)'},
    note: {tr: '3. sınıf, devam ediyor', en: 'Third year, ongoing'}
  },
  {
    id: 'omu',
    type: 'school',
    title: {tr: 'Ön-Yüz Yazılım Geliştirme (ön lisans)', en: 'Front-End Software Development (associate degree)'},
    place: {tr: 'Ondokuz Mayıs Üniversitesi', en: 'Ondokuz Mayıs University'},
    period: '2024 – 2026',
    grade: {tr: '3,50 / 4,00', en: '3.50 / 4.00'},
    note: {tr: 'Mezun', en: 'Graduated'}
  },
  {
    id: 'ordu-bahcesehir',
    type: 'school',
    place: {tr: 'Ordu Özel Bahçeşehir Fen Lisesi', en: 'Ordu Bahçeşehir Private Science High School'},
    note: {tr: 'Lise', en: 'High school'}
  },
  {
    id: 'veri-analizi',
    type: 'program',
    title: {tr: 'Veri Analizi Okulu', en: 'Data Analysis School'},
    place: {tr: 'YÖK ve BTK Akademi', en: 'YÖK and BTK Akademi'},
    note: {tr: 'Eğitim programı', en: 'Training programme'}
  },
  {
    id: 'yz-icerik',
    type: 'program',
    title: {tr: 'Yapay Zekâ ile İçerik Üretimi', en: 'Content Creation with AI'},
    place: {tr: 'BTK Akademi', en: 'BTK Akademi'},
    note: {tr: 'Eğitim programı', en: 'Training programme'}
  },
  {
    id: 'fll',
    type: 'program',
    title: {tr: 'Takım kaptanlığı', en: 'Team captain'},
    place: {tr: 'FIRST LEGO League', en: 'FIRST LEGO League'},
    note: {tr: 'Robotik turnuvası', en: 'Robotics tournament'}
  }
];

export const skills: SkillGroup[] = [
  {
    id: 'frontend',
    title: {tr: 'Arayüz', en: 'Front end'},
    items: {
      tr: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
      en: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS']
    }
  },
  {
    id: 'backend',
    title: {tr: 'Sunucu ve veri', en: 'Back end and data'},
    items: {
      tr: ['Node.js, Express', 'PostgreSQL', 'Supabase', 'Prisma', 'Python (veri analizi)'],
      en: ['Node.js, Express', 'PostgreSQL', 'Supabase', 'Prisma', 'Python (data analysis)']
    }
  },
  {
    id: 'design',
    title: {tr: 'Tasarım', en: 'Design'},
    items: {
      tr: ['Figma', 'Mobil öncelikli tasarım', 'Bileşen sistemleri', 'Kurumsal kimlik'],
      en: ['Figma', 'Mobile-first design', 'Component systems', 'Corporate identity']
    }
  },
  {
    id: 'ops',
    title: {tr: 'Yayın ve otomasyon', en: 'Deployment and automation'},
    items: {
      tr: ['Linux, VPS, Nginx', 'Git, GitHub', 'Yapay zekâ API’leri', 'İş akışı otomasyonu'],
      en: ['Linux, VPS, Nginx', 'Git, GitHub', 'AI APIs', 'Workflow automation']
    }
  }
];
