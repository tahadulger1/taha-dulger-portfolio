import Image from 'next/image';
import {useLocale, useMessages, useTranslations} from 'next-intl';
import {
  education,
  experience,
  finishedProjects,
  lastUpdated,
  ongoingProjects,
  profile,
  skills,
  type Education,
  type Locale,
  type Project
} from '@/content';
import {Link} from '@/i18n/routing';
import {Avatar, Cover, Envelope} from './art';
import PcSwitch from './PcSwitch';
import VisitCounter from './VisitCounter';
import WordArt from './WordArt';
import s from './retro.module.css';

const mailto = (subject: string) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

export default function RetroPage() {
  return (
    <div className={s.desk} id="top">
      <div className={s.page}>
        <Header />
        <main>
          <About />
          <Projects />
          <ExperienceSection />
          <School />
          <Documents />
          <Skills />
          <Construction />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

function Header() {
  const t = useTranslations('Welcome');
  const nav = useTranslations('Nav');
  const locale = useLocale() as Locale;
  const other: Locale = locale === 'tr' ? 'en' : 'tr';
  const phrases = (useMessages() as unknown as {Welcome: {marquee: string[]}}).Welcome.marquee;

  const links = [
    ['#hakkimda', 'home'],
    ['#projeler', 'projects'],
    ['#deneyim', 'experience'],
    ['#okul', 'school'],
    ['#belgeler', 'documents'],
    ['#yetenekler', 'skills'],
    ['#iletisim', 'contact']
  ] as const;

  return (
    <header>
      <div className={s.sky}>
        <p className={s.language}>
          <Link href="/" locale={other} hrefLang={other} lang={other}>
            {t('switchLanguage')}
          </Link>
        </p>
        <h1>
          <span className="sr-only">
            {t('line1')} {t('line2')}
          </span>
          <WordArt line1={t('line1')} line2={t('line2')} className={s.wordart} />
          <span className={s.owner}>{t('owner')}</span>
        </h1>
      </div>

      <div className={s.marquee}>
        <label className={s.marqueeStop}>
          <input type="checkbox" className="sr-only" />
          <span className="sr-only">{t('marqueeStop')}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path className={s.iconPause} d="M3 2h4v12H3zM9 2h4v12H9z" />
            <path className={s.iconPlay} d="M3 1.5 14 8 3 14.5z" />
          </svg>
        </label>
        <div className={s.marqueeWindow}>
          <div className={s.marqueeTrack}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {phrases.map((phrase) => (
                  <li key={phrase}>{phrase}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <nav aria-label={nav('label')} className={s.nav}>
        <ul>
          {links.map(([href, key]) => (
            <li key={href}>
              <a href={href}>{nav(key)}</a>
            </li>
          ))}
          <li>
            <Link href="/cv" className={s.navCv}>
              {nav('cv')}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Section({
  id,
  title,
  intro,
  className,
  children
}: {
  id: string;
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const t = useTranslations('Nav');
  return (
    <section id={id} className={`${s.section} ${className ?? ''}`} aria-labelledby={`${id}-baslik`}>
      <h2 id={`${id}-baslik`}>{title}</h2>
      {intro && <p className={s.intro}>{intro}</p>}
      {children}
      <p className={s.up}>
        <a href="#top">{t('top')}</a>
      </p>
    </section>
  );
}

function About() {
  const t = useTranslations('About');
  const locale = useLocale() as Locale;
  const facts = [
    [t('job'), profile.role[locale]],
    [t('place'), profile.location[locale]],
    [t('status'), t('statusValue')]
  ];

  return (
    <Section id="hakkimda" title={t('title')}>
      <div className={s.about}>
        <figure className={s.avatar}>
          <Avatar title={t('avatarAlt')} />
          <figcaption>{t('avatarNote')}</figcaption>
        </figure>
        <div>
          {profile.about[locale].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className={s.facts}>
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className={s.approach}>
          <h3>{t('approachTitle')}</h3>
          <p>{profile.approach[locale]}</p>
        </div>
      </div>
    </Section>
  );
}

function ProjectCard({project}: {project: Project}) {
  const t = useTranslations('Projects');
  const locale = useLocale() as Locale;
  const name = project.name[locale];

  const picture = project.image ? (
    <>
      <Image
        src={project.image.src}
        alt={project.image.alt[locale]}
        width={1200}
        height={750}
        sizes="(min-width: 700px) 360px, calc(100vw - 60px)"
      />
      {project.image.demo && <span className={s.drawing}>{t('demo')}</span>}
    </>
  ) : project.cover ? (
    <>
      <Cover id={project.cover} />
      <span className={s.drawing}>{t('drawing')}</span>
    </>
  ) : null;

  return (
    <article className={s.card}>
      <h3>
        {name}
        {project.isNew && <span className={s.new}>{t('new')}</span>}
      </h3>
      <div className={s.picture}>
        {project.url ? (
          <a href={project.url} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
            {picture}
          </a>
        ) : (
          picture
        )}
      </div>
      <p className={s.kind}>{project.kind[locale]}</p>
      <p>{project.story[locale]}</p>
      <p className={s.tech}>
        <b>{t('tech')}:</b> {project.tech[locale].join(', ')}
      </p>
      <p className={s.cardLink}>
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('visitLabel', {name})}
            className={s.button}
          >
            {t('visit')}
          </a>
        ) : (
          <span className={s.noLink}>{project.noLink?.[locale]}</span>
        )}
      </p>
    </article>
  );
}

function Projects() {
  const t = useTranslations('Projects');
  return (
    <Section id="projeler" title={t('title')} intro={t('intro')}>
      <div className={s.cards}>
        {finishedProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

function ExperienceSection() {
  const t = useTranslations('Experience');
  const locale = useLocale() as Locale;
  return (
    <Section id="deneyim" title={t('title')}>
      <ol className={s.jobs}>
        {experience.map((job) => (
          <li key={job.id}>
            <p className={s.period}>
              {job.period[locale]}
            </p>
            <div>
              <h3>{job.place[locale]}</h3>
              <p className={s.role}>{job.role[locale]}</p>
              <p>{job.summary[locale]}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function InfoCard({item}: {item: Education}) {
  const t = useTranslations('School');
  const locale = useLocale() as Locale;
  return (
    <li className={`${s.infoCard} ${item.type === 'program' ? s.program : ''}`}>
      <p className={s.infoNote}>
        {item.note[locale]}
        {item.period && <span>{item.period}</span>}
      </p>
      <h3>{item.place[locale]}</h3>
      {item.title && <p>{item.title[locale]}</p>}
      {item.grade && (
        <p className={s.grade}>
          <span>{t('grade')}</span>
          <b>{item.grade[locale]}</b>
        </p>
      )}
    </li>
  );
}

function School() {
  const t = useTranslations('School');
  return (
    <Section id="okul" title={t('title')}>
      <ul className={s.infoCards}>
        {education.filter((e) => e.type === 'school').map((e) => <InfoCard key={e.id} item={e} />)}
      </ul>
    </Section>
  );
}

function Documents() {
  const t = useTranslations('Documents');
  return (
    <Section id="belgeler" title={t('title')} intro={t('intro')}>
      <ul className={s.infoCards}>
        {education.filter((e) => e.type === 'program').map((e) => <InfoCard key={e.id} item={e} />)}
      </ul>
    </Section>
  );
}

function Skills() {
  const t = useTranslations('Skills');
  const locale = useLocale() as Locale;
  return (
    <Section id="yetenekler" title={t('title')} intro={t('intro')}>
      <div className={s.skills}>
        {skills.map((group) => (
          <div key={group.id}>
            <h3>{group.title[locale]}</h3>
            <ul>
              {group.items[locale].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Construction() {
  const t = useTranslations('Construction');
  return (
    <Section id="yapim" title={t('title')} intro={t('intro')} className={s.construction}>
      <div className={s.cards}>
        {ongoingProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const t = useTranslations('Contact');
  return (
    <Section id="iletisim" title={t('title')} intro={t('intro')}>
      <div className={s.contact}>
        <div className={s.mail}>
          <Envelope className={s.envelope} />
          <a href={mailto(t('mailSubject'))} className={s.button}>
            {t('mail')}
          </a>
          <p className={s.address}>{profile.email}</p>
        </div>
        <ul className={s.links}>
          <li>
            <b>LinkedIn</b>
            <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer">
              {profile.linkedin.label}
            </a>
          </li>
          <li>
            <b>GitHub</b>
            <a href={profile.github.url} target="_blank" rel="noopener noreferrer">
              {profile.github.label}
            </a>
          </li>
        </ul>
        <div className={s.cv}>
          <h3>{t('cvTitle')}</h3>
          <p>{t('cvText')}</p>
          <Link href="/cv" className={s.button}>
            {t('cvLink')}
          </Link>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  const t = useTranslations('Footer');
  const counter = (useMessages() as unknown as {Footer: {counter: string}}).Footer.counter;
  const locale = useLocale() as Locale;
  return (
    <footer className={s.footer}>
      <VisitCounter
        template={counter}
        note={t('counterNote')}
        className={s.counter}
        digitsClassName={s.digits}
      />
      <p>
        {t('resolution')} <small>{t('resolutionNote')}</small>
      </p>
      <PcSwitch label={t('pc')} className={`${s.button} ${s.pcSwitch}`} />
      <p>
        © 2026 {profile.name}. {t('updated', {date: lastUpdated[locale]})}
      </p>
    </footer>
  );
}
