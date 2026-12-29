import {useText} from '../text';
import {useDesktop} from '../context';
import Wallpaper, {wallpapers} from '../Wallpaper';
import s from './apps.module.css';

export default function WallpaperPicker() {
  const t = useText('Wallpaper');
  const {wallpaper, setWallpaper} = useDesktop();

  return (
    <fieldset className={s.wallpapers}>
      <legend>{t('pick')}</legend>
      {wallpapers.map((id) => (
        <label key={id}>
          <input
            type="radio"
            name="wallpaper"
            className="sr-only"
            checked={wallpaper === id}
            onChange={() => setWallpaper(id)}
          />
          <Wallpaper id={id} />
          <span>{t(id)}</span>
        </label>
      ))}
    </fieldset>
  );
}
