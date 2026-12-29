import {Icon} from '../icons';
import {useText} from '../text';
import s from './apps.module.css';

/** Aşama 5'te oyunun kendisiyle değişecek. */
export default function EggField() {
  const t = useText('Soon');
  return (
    <div className={s.soon}>
      <Icon id="eggfield" size={72} />
      <div>
        <h3>{t('title')}</h3>
        <p>{t('text')}</p>
      </div>
    </div>
  );
}
