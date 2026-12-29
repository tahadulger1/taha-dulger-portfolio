import {projects, type Project} from '@/content';
import {useDesktop, usePath} from '../context';
import {useLocale, useText} from '../text';
import {Explorer, Files, Places, SideBox, type FileItem} from './Explorer';
import ProjectPicture from './ProjectPicture';
import s from './explorer.module.css';

export default function Projects() {
  const t = useText('Projects');
  const names = useText('Apps');
  const locale = useLocale();
  const {openApp} = useDesktop();
  const [path, go] = usePath('projects');
  const project = projects.find((p) => p.id === path);

  return (
    <Explorer
      icon="projects"
      address={[names('projects'), ...(project ? [project.name[locale]] : [])]}
      path={path}
      onBack={() => go('')}
      side={
        project ? (
          <Details project={project} />
        ) : (
          <>
            <SideBox title={names('projects')}>
              <p>{t('intro')}</p>
            </SideBox>
            <Places
              items={[
                {icon: 'pictures', label: names('pictures'), onOpen: () => openApp('pictures')},
                {icon: 'internet', label: names('internet'), onOpen: () => openApp('internet')}
              ]}
            />
          </>
        )
      }
    >
      {project ? (
        <ProjectFiles project={project} />
      ) : (
        <Files
          label={names('projects')}
          items={projects.map((p) => ({
            id: p.id,
            label: p.name[locale],
            note: p.status === 'inProgress' ? t('inProgress') : p.kind[locale],
            badge: p.isNew ? t('new') : undefined,
            art: (
              <span className={s.folderArt}>
                <ProjectPicture project={p} thumb />
              </span>
            ),
            onOpen: () => go(p.id)
          }))}
        />
      )}
    </Explorer>
  );
}

function Details({project}: {project: Project}) {
  const t = useText('Projects');
  const explorer = useText('Explorer');
  const locale = useLocale();
  return (
    <SideBox title={explorer('details')}>
      <p>{project.summary[locale]}</p>
      <h4>{t('kind')}</h4>
      <p>{project.kind[locale]}</p>
      <h4>{t('tech')}</h4>
      <ul className={s.tech}>
        {project.tech[locale].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {project.noLink && <p className={s.noLink}>{project.noLink[locale]}</p>}
    </SideBox>
  );
}

function ProjectFiles({project}: {project: Project}) {
  const t = useText('Projects');
  const locale = useLocale();
  const {openApp} = useDesktop();

  const items: FileItem[] = [
    {id: 'about', label: t('about'), icon: 'readme', onOpen: () => openApp('notepad', project.id)},
    {
      id: 'picture',
      label: project.image ? t('picture') : t('drawing'),
      note: project.image?.demo ? t('demo') : undefined,
      thumb: <ProjectPicture project={project} thumb />,
      onOpen: () => openApp('pictures', project.id)
    }
  ];
  if (project.url) {
    items.push({id: 'site', label: t('site'), icon: 'internet', onOpen: () => openApp('internet', project.id)});
  }
  return <Files label={project.name[locale]} items={items} />;
}
