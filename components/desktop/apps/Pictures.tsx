import {useEffect, useRef, useState} from 'react';
import {projects} from '@/content';
import {useDesktop, usePath} from '../context';
import {useLocale, useText} from '../text';
import {Explorer, Files, Places, SideBox} from './Explorer';
import ProjectPicture from './ProjectPicture';
import s from './explorer.module.css';

const SLIDE_MS = 4000;

export default function Pictures() {
  const names = useText('Apps');
  const t = useText('Pictures');
  const project = useText('Projects');
  const locale = useLocale();
  const {openApp} = useDesktop();
  const [path, go] = usePath('pictures');
  const at = projects.findIndex((p) => p.id === path);

  if (at >= 0) return <Viewer at={at} go={go} />;

  return (
    <Explorer
      icon="pictures"
      address={[names('pictures')]}
      path=""
      onBack={() => go('')}
      side={
        <>
          <SideBox title={names('pictures')}>
            <p>{t('intro')}</p>
          </SideBox>
          <Places items={[{icon: 'projects', label: names('projects'), onOpen: () => openApp('projects')}]} />
        </>
      }
    >
      <Files
        label={names('pictures')}
        items={projects.map((p) => ({
          id: p.id,
          label: p.name[locale],
          note: p.image?.demo ? project('demo') : p.image ? undefined : project('drawing'),
          thumb: <ProjectPicture project={p} thumb />,
          onOpen: () => go(p.id)
        }))}
      />
    </Explorer>
  );
}

function Viewer({at, go}: {at: number; go: (path: string) => void}) {
  const t = useText('Pictures');
  const labels = useText('Projects');
  const locale = useLocale();
  const {openApp} = useDesktop();
  const [playing, setPlaying] = useState(false);
  const project = projects[at];
  const step = (by: number) => projects[(at + by + projects.length) % projects.length].id;
  const next = step(1);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => go(next), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, next, go]);

  const turn = (by: number) => {
    setPlaying(false);
    go(step(by));
  };

  // Ok tuşları, odak pencerenin neresinde olursa olsun çalışır.
  const root = useRef<HTMLDivElement>(null);
  const turnRef = useRef(turn);
  turnRef.current = turn;
  useEffect(() => {
    const win = root.current?.closest<HTMLElement>('[role=dialog]');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') turnRef.current(-1);
      if (event.key === 'ArrowRight') turnRef.current(1);
    };
    win?.addEventListener('keydown', onKeyDown);
    return () => win?.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className={s.viewer} ref={root}>
      <figure>
        <div className={s.photo}>
          <ProjectPicture key={project.id} project={project} />
        </div>
        <figcaption aria-live={playing ? 'off' : 'polite'}>
          <b>{project.name[locale]}</b>
          {!project.image && <span>{labels('drawing')}</span>}
          {project.image?.demo && <span>{labels('demo')}</span>}
          <span>{t('position', {at: String(at + 1), total: String(projects.length)})}</span>
        </figcaption>
      </figure>
      <div className={s.viewerBar}>
        <button type="button" onClick={() => go('')}>
          {t('all')}
        </button>
        <button type="button" onClick={() => turn(-1)}>
          {t('previous')}
        </button>
        <button type="button" onClick={() => setPlaying(!playing)}>
          {t(playing ? 'pause' : 'play')}
        </button>
        <button type="button" onClick={() => turn(1)}>
          {t('next')}
        </button>
        <button type="button" onClick={() => openApp('projects', project.id)}>
          {t('folder')}
        </button>
      </div>
    </div>
  );
}
