import {projects} from '@/content';
import {useDesktop, usePath} from '../context';
import {useLocale, useText} from '../text';
import s from './apps.module.css';

/** Proje klasörlerindeki "Proje Hakkında.txt". */
export default function Notepad() {
  const t = useText('Projects');
  const locale = useLocale();
  const {openApp} = useDesktop();
  const [path] = usePath('notepad');
  const project = projects.find((p) => p.id === path);
  if (!project) return null;

  return (
    <div className={s.note}>
      <h3 className={s.noteTitle}>{project.name[locale]}</h3>
      <p className={s.noteRole}>{project.status === 'inProgress' ? t('inProgress') : project.kind[locale]}</p>
      <p>{project.story[locale]}</p>
      <h4>{t('tech')}</h4>
      <p>{project.tech[locale].join(', ')}</p>
      {project.url ? (
        <button type="button" className={`${s.button} ${s.noteAction}`} onClick={() => openApp('internet', project.id)}>
          {t('site')}
        </button>
      ) : (
        <p className={s.noteAction}>{project.noLink?.[locale]}</p>
      )}
    </div>
  );
}
