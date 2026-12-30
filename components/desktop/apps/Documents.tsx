import {cvFile, education, experience} from '@/content';
import {useDesktop, usePath} from '../context';
import {useLocale, useText} from '../text';
import {Explorer, Files, Places, SideBox} from './Explorer';
import s from './explorer.module.css';

const folders = ['experience', 'school', 'program'] as const;

export default function Documents() {
  const t = useText('Documents');
  const names = useText('Apps');
  const locale = useLocale();
  const {openApp, crash} = useDesktop();
  const [path, go] = usePath('documents');
  const folder = folders.find((id) => id === path);

  return (
    <Explorer
      icon="documents"
      address={[names('documents'), ...(folder ? [t(folder)] : [])]}
      path={path}
      onBack={() => go('')}
      side={
        <>
          <SideBox title={folder ? t(folder) : names('documents')}>
            <p>{folder && folder !== 'experience' ? t('cardNote') : t('intro')}</p>
          </SideBox>
          <Places
            items={
              folder
                ? folders
                    .filter((id) => id !== folder)
                    .map((id) => ({icon: 'folder', label: t(id), onOpen: () => go(id)}))
                : [
                    {icon: 'computer', label: names('computer'), onOpen: () => openApp('computer')},
                    {icon: 'projects', label: names('projects'), onOpen: () => openApp('projects')}
                  ]
            }
          />
        </>
      }
    >
      {!folder && (
        <Files
          label={names('documents')}
          items={[
            ...folders.map((id) => ({id, label: t(id), onOpen: () => go(id)})),
            {id: 'cv', label: names('cv'), icon: 'cv', href: locale === 'tr' ? '/cv' : '/en/cv'},
            {id: 'pdf', label: t('pdf'), icon: 'readme', href: cvFile(locale)},
            {id: 'script', label: t('script'), icon: 'script', onOpen: crash}
          ]}
        />
      )}
      {folder === 'experience' && (
        <ol className={s.cards}>
          {experience.map((job) => (
            <li key={job.id}>
              <p className={s.period}>{job.period[locale]}</p>
              <h3>{job.place[locale]}</h3>
              <p className={s.role}>{job.role[locale]}</p>
              <p>{job.summary[locale]}</p>
            </li>
          ))}
        </ol>
      )}
      {folder && folder !== 'experience' && (
        <ul className={s.cards}>
          {education
            .filter((item) => item.type === folder)
            .map((item) => (
              <li key={item.id}>
                <p className={s.period}>{[item.note[locale], item.period].filter(Boolean).join(', ')}</p>
                <h3>{item.place[locale]}</h3>
                {item.title && <p>{item.title[locale]}</p>}
                {item.grade && (
                  <p className={s.grade}>
                    {t('grade')}: <b>{item.grade[locale]}</b>
                  </p>
                )}
              </li>
            ))}
        </ul>
      )}
    </Explorer>
  );
}
