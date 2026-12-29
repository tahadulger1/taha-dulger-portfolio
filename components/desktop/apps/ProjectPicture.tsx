import Image from 'next/image';
import type {Project} from '@/content';
import {Cover} from '@/components/retro/art';
import {useLocale} from '../text';

/** Projenin ekran görüntüsü, yoksa temsilî çizimi. `thumb` ise ekran okuyucuya söylenmez. */
export default function ProjectPicture({project, thumb = false}: {project: Project; thumb?: boolean}) {
  const locale = useLocale();
  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt={thumb ? '' : project.image.alt[locale]}
        width={1200}
        height={750}
        sizes={thumb ? '180px' : '900px'}
        draggable={false}
      />
    );
  }
  return project.cover ? <Cover id={project.cover} title={thumb ? undefined : project.summary[locale]} /> : null;
}
