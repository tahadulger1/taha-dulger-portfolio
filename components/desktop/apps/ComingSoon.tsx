import {useText} from '../text';
import {useDesktop} from '../context';
import {Icon, type IconId} from '../icons';
import s from './apps.module.css';

/**
 * Aşama 3 ve 5'te gerçek içerikleriyle değişecek geçici pencereler.
 * `section`, aynı içeriğin web sayfasında bulunduğu bölümdür.
 */
function ComingSoon({icon, section}: {icon: IconId; section?: string}) {
  const t = useText('Soon');
  const {goToWeb} = useDesktop();

  return (
    <div className={s.soon}>
      <Icon id={icon} size={72} />
      <div>
        <h3>{t('title')}</h3>
        <p>{section ? t('withSection') : t('text')}</p>
        {section && (
          <button type="button" className={s.button} onClick={() => goToWeb(section)}>
            {t('open')}
          </button>
        )}
      </div>
    </div>
  );
}

export const ProjectsSoon = () => <ComingSoon icon="projects" section="projeler" />;
export const PicturesSoon = () => <ComingSoon icon="pictures" section="projeler" />;
export const DocumentsSoon = () => <ComingSoon icon="documents" section="deneyim" />;
export const ComputerSoon = () => <ComingSoon icon="computer" section="yetenekler" />;
export const InternetSoon = () => <ComingSoon icon="internet" section="projeler" />;
export const MessengerSoon = () => <ComingSoon icon="messenger" section="iletisim" />;
export const EggFieldSoon = () => <ComingSoon icon="eggfield" />;
export const RecycleSoon = () => <ComingSoon icon="recycle" />;
