import Image from 'next/image';
import {useEffect, useState} from 'react';
import {projects, type Project} from '@/content';
import {usePath} from '../context';
import {Icon} from '../icons';
import {useLocale, useText} from '../text';
import ProjectPicture from './ProjectPicture';
import s from './programs.module.css';

type Site = Project & {url: string};
const sites = projects.filter((p): p is Site => Boolean(p.url));

export default function Internet() {
  const t = useText('Internet');
  const labels = useText('Projects');
  const locale = useLocale();
  const [path, go] = usePath('internet');
  const [visit, setVisit] = useState(0);
  const site = sites.find((p) => p.id === path);

  return (
    <div className={s.browser}>
      <div className={s.browserBar}>
        <button type="button" onClick={() => go('')} disabled={!site}>
          {t('home')}
        </button>
        <button type="button" onClick={() => setVisit((n) => n + 1)} disabled={!site || Boolean(site.pageShot)}>
          {t('reload')}
        </button>
        <p className={s.url}>
          <span className="sr-only">{t('address')}: </span>
          <Icon id="internet" size={18} />
          <span>{site ? site.url : t('homeAddress')}</span>
        </p>
        {site && (
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className={s.newTab}
            aria-label={labels('openTabLabel', {name: site.name[locale]})}
          >
            {labels('openTab')}
          </a>
        )}
      </div>
      {!site ? (
        <Home onPick={go} />
      ) : site.pageShot ? (
        <div className={s.shot} key={site.id} tabIndex={0} role="region" aria-label={site.name[locale]}>
          <Image
            src={site.pageShot.src}
            alt={t('shotAlt', {name: site.name[locale]})}
            width={site.pageShot.width}
            height={site.pageShot.height}
            unoptimized
            priority
          />
        </div>
      ) : (
        <LiveSite key={`${site.id}-${visit}`} site={site} />
      )}
      {site && <p className={s.statusBar}>{t(site.pageShot ? 'shot' : 'live')}</p>}
    </div>
  );
}

function LiveSite({site}: {site: Site}) {
  const t = useText('Internet');
  const locale = useLocale();
  const [loading, setLoading] = useState(true);

  // Bağlantı hiç yanıt vermezse yükleniyor yazısı ekranda kalmasın.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={s.live}>
      <iframe
        src={site.url}
        title={site.name[locale]}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        onLoad={() => setLoading(false)}
      />
      {loading && (
        <p className={s.loading} role="status">
          {t('loading')}
          <span aria-hidden="true" />
        </p>
      )}
    </div>
  );
}

function Home({onPick}: {onPick: (id: string) => void}) {
  const t = useText('Internet');
  const locale = useLocale();
  return (
    <div className={s.home}>
      <h3>{t('title')}</h3>
      <p>{t('intro')}</p>
      <ul>
        {sites.map((site) => (
          <li key={site.id}>
            <button type="button" onClick={() => onPick(site.id)}>
              <ProjectPicture project={site} thumb />
              <b>{site.name[locale]}</b>
              <span>{site.url.replace('https://', '')}</span>
              <em>{t(site.pageShot ? 'shotBadge' : 'liveBadge')}</em>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
