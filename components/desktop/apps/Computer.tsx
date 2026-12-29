import {profile, skills} from '@/content';
import {Icon} from '../icons';
import {useLocale, useText} from '../text';
import s from './programs.module.css';

export default function Computer() {
  const t = useText('Computer');
  const locale = useLocale();
  const facts = [
    ['user', profile.name],
    ['role', profile.role[locale]],
    ['place', profile.location[locale]],
    ['status', t('statusValue')],
    ['fuel', t('fuelValue')]
  ];

  return (
    <div className={s.computer}>
      <section>
        <h3>{t('system')}</h3>
        <div className={s.system}>
          <Icon id="computer" size={84} />
          <dl>
            {facts.map(([key, value]) => (
              <div key={key}>
                <dt>{t(key)}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section>
        <h3>{t('drives')}</h3>
        <ul className={s.drives}>
          {skills.map((group, i) => (
            <li key={group.id}>
              <Icon id="drive" size={40} />
              <div>
                <h4>
                  {group.title[locale]} ({'CDEFGH'[i]}:)
                </h4>
                <ul>
                  {group.items[locale].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <p className={s.small}>{t('note')}</p>
      </section>
    </div>
  );
}
