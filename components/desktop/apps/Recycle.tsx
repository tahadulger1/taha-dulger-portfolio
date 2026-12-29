import {useState} from 'react';
import {ideas} from '@/content';
import {Icon} from '../icons';
import {play} from '../sound';
import {useLocale, useText} from '../text';
import button from './apps.module.css';
import s from './programs.module.css';

export default function Recycle() {
  const t = useText('Recycle');
  const locale = useLocale();
  const [tried, setTried] = useState(false);

  return (
    <div className={s.recycle}>
      <p>{t('intro')}</p>
      <ul>
        {ideas.map((idea) => (
          <li key={idea.id}>
            <Icon id="folder" size={40} />
            <div>
              <h3>{idea.name}</h3>
              <p>
                {t('life')}: {t('lifeValue')}
              </p>
              <p>
                <b>{t('why')}</b> {idea.note[locale]}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className={s.empty}>
        <button type="button" className={button.button} onClick={() => {
            play('error');
            setTried(true);
          }}>
          {t('empty')}
        </button>
        <p role="status">{tried && t('emptied')}</p>
      </div>
    </div>
  );
}
