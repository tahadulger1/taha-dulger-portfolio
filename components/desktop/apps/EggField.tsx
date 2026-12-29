import Hen from '../Hen';
import {useText} from '../text';
import s from './apps.module.css';

/** Aşama 5'te oyunun kendisiyle değişecek. */
export default function EggField() {
  const t = useText('Soon');
  return (
    <div className={s.soon}>
      <Hen className={s.hen} />
      <div>
        <h3>{t('title')}</h3>
        <p>{t('text')}</p>
      </div>
    </div>
  );
}
