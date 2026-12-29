import {useLocale, useText} from '../text';
import {profile} from '@/content';
import {useDesktop} from '../context';
import {Icon} from '../icons';
import {apps as definitions, type AppId} from '../registry';
import s from './apps.module.css';

const shortcuts: AppId[] = ['projects', 'documents', 'computer', 'messenger'];

export default function ReadMe() {
  const t = useText('ReadMe');
  const apps = useText('Apps');
  const locale = useLocale();
  const {openApp} = useDesktop();

  return (
    <div className={s.note}>
      <h3 className={s.noteTitle}>{profile.name}</h3>
      <p className={s.noteRole}>
        {profile.role[locale]}, {profile.location[locale]}
      </p>
      {profile.about[locale].map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <h4>{t('approach')}</h4>
      <p>{profile.approach[locale]}</p>
      <h4>{t('where')}</h4>
      <ul className={s.shortcuts}>
        {shortcuts.map((id) => (
          <li key={id}>
            <button type="button" onClick={() => openApp(id)}>
              <Icon id={definitions[id].icon} size={32} />
              <span>
                <b>{apps(id)}</b>
                {t(`hints.${id}`)}
              </span>
            </button>
          </li>
        ))}
        <li>
          <a href={locale === 'tr' ? '/cv' : '/en/cv'} target="_blank" rel="noopener">
            <Icon id="cv" size={32} />
            <span>
              <b>{apps('cv')}</b>
              {t('hints.cv')}
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}
