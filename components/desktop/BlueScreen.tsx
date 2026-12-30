import {useEffect, useRef} from 'react';
import {play} from './sound';
import {useText} from './text';
import s from './extras.module.css';

/** SAKIN_ACMA.bat dosyasını açana çıkan şaka. Herhangi bir tuş ya da tık kapatır. */
export default function BlueScreen({onClose}: {onClose: () => void}) {
  const t = useText('BlueScreen');
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    button.current?.focus();
    play('error');
    const onKeyDown = (event: KeyboardEvent) => {
      // Dosyayı açan tuş basılı kaldıysa sayma.
      if (event.repeat) return;
      event.preventDefault();
      event.stopPropagation();
      onClose();
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      before?.focus();
    };
  }, [onClose]);

  return (
    <div
      className={s.blue}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="blue-title"
      aria-describedby="blue-text"
      onClick={onClose}
    >
      <div>
        <h2 id="blue-title">{t('title')}</h2>
        <div id="blue-text">
          <p>{t('what')}</p>
          <p className={s.code}>{t('code')}</p>
          <ul>
            <li>{t('step1')}</li>
            <li>{t('step2')}</li>
            <li>{t('step3')}</li>
          </ul>
          <p>
            <b>{t('joke')}</b>
          </p>
        </div>
        <button ref={button} type="button">
          {t('continue')}
        </button>
      </div>
    </div>
  );
}
