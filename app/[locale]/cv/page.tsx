import type {Metadata} from 'next';
import {useTranslations} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {use} from 'react';
import {cvFile, education, experience, profile, projects, skills, type Locale} from '@/content';
import {Link, routing} from '@/i18n/routing';
import PrintButton from './PrintButton';

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({locale, namespace: 'Meta'});
  return {
    title: t('cvTitle'),
    alternates: {
      canonical: locale === routing.defaultLocale ? '/cv' : `/${locale}/cv`,
      languages: {tr: '/cv', en: '/en/cv'}
    }
  };
}

const shortUrl = (url: string) => url.replace(/^https:\/\//, '');

export default function CvPage({params}: Props) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations('Cv');
  const welcome = useTranslations('Welcome');
  const other: Locale = locale === 'tr' ? 'en' : 'tr';

  const contacts = [
    {href: `mailto:${profile.email}`, label: profile.email},
    {href: profile.linkedin.url, label: profile.linkedin.label},
    {href: profile.github.url, label: profile.github.label}
  ];

  return (
    <div className="min-h-screen bg-[#eef3f8] sm:pb-10 print:pb-0 font-[family-name:var(--font-retro)] text-base lg:text-[15px] leading-relaxed text-[#1b1b2a] print:min-h-0 print:bg-white print:text-[8.5pt] print:leading-[1.25]">
      <nav className="mx-auto flex max-w-[820px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 print:hidden">
        <Link href="/" className="py-2.5 text-[#0000c8] underline">
          {t('back')}
        </Link>
        <Link href="/cv" locale={other} hrefLang={other} lang={other} className="py-2.5 text-[#0000c8] underline">
          {welcome('switchLanguage')}
        </Link>
        <PrintButton
          label={t('print')}
          className="py-2.5 text-[#0000c8] underline sm:ml-auto"
        />
        <a
          href={cvFile(locale)}
          download
          className="inline-flex min-h-11 items-center bg-[#000080] px-4 font-bold text-white hover:bg-[#1a1aa0]"
        >
          {t('download')}
        </a>
      </nav>

      <main className="mx-auto max-w-[820px] border-t-8 border-[#000080] bg-white px-5 py-8 sm:px-12 sm:py-10 print:max-w-none print:border-0 print:p-0">
        <header>
          <h1 className="text-3xl font-bold tracking-tight text-[#000080] print:text-[18pt]">{profile.name}</h1>
          <p className="text-lg print:text-[10pt]">
            {profile.role[locale]}, {profile.location[locale]}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-6 print:mt-1">
            {contacts.map(({href, label}) => (
              <li key={href}>
                <a href={href} className="inline-block break-all py-2 text-[#0000c8] underline sm:py-0.5 print:py-0">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-[65ch] print:mt-2 print:max-w-none">{profile.summary[locale]}</p>
        </header>

        <CvSection title={t('experience')}>
          {experience.map((job) => (
            <Row key={job.id} aside={job.period[locale]}>
              <h3 className="font-bold">
                {job.role[locale]}, {job.place[locale]}
              </h3>
              <p>{job.summary[locale]}</p>
            </Row>
          ))}
        </CvSection>

        <CvSection title={t('projects')}>
          {projects.map((project) => (
            <Row key={project.id} aside={project.kind[locale]}>
              <h3 className="font-bold">
                {project.name[locale]}
                {project.url && (
                  <a
                    href={project.url}
                    className="ml-3 inline-block break-all font-normal text-[#0000c8] underline"
                  >
                    {shortUrl(project.url)}
                  </a>
                )}
              </h3>
              <p>{project.summary[locale]}</p>
              <p className="text-[#4a4a5c]">{project.tech[locale].join(', ')}</p>
            </Row>
          ))}
        </CvSection>

        <CvSection title={t('education')}>
          {education
            .filter((item) => item.type === 'school')
            .map((item) => (
              <Row key={item.id} aside={item.period ?? item.note[locale]}>
                <h3 className="font-bold">{item.place[locale]}</h3>
                {item.title && (
                  <p>
                    {item.title[locale]}
                    {item.grade && <>. {t('grade', {grade: item.grade[locale]})}</>}
                  </p>
                )}
              </Row>
            ))}
        </CvSection>

        <CvSection title={t('programs')}>
          {education
            .filter((item) => item.type === 'program')
            .map((item) => (
              <Row key={item.id} aside={item.note[locale]}>
                <h3>
                  {item.title && <b>{item.title[locale]}, </b>}
                  {item.place[locale]}
                </h3>
              </Row>
            ))}
        </CvSection>

        <CvSection title={t('skills')}>
          {skills.map((group) => (
            <Row key={group.id} aside={group.title[locale]}>
              <p>{group.items[locale].join(', ')}</p>
            </Row>
          ))}
        </CvSection>
      </main>
    </div>
  );
}

function CvSection({title, children}: {title: string; children: React.ReactNode}) {
  return (
    <section className="mt-7 print:mt-1.5">
      <h2 className="mb-3 border-b-2 border-[#000080] pb-1 text-lg font-bold text-[#000080] print:mb-1 print:break-after-avoid print:pb-0 print:text-[10pt]">
        {title}
      </h2>
      <div className="space-y-4 print:space-y-[2.5pt]">{children}</div>
    </section>
  );
}

function Row({aside, children}: {aside: string; children: React.ReactNode}) {
  return (
    <div className="gap-6 sm:grid sm:grid-cols-[190px_1fr] print:grid print:break-inside-avoid print:grid-cols-[135px_1fr] print:gap-3">
      <p className="text-[#4a4a5c]">{aside}</p>
      <div>{children}</div>
    </div>
  );
}
