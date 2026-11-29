import { ExternalLink } from 'lucide-react';
import type { ProjectCaseStudy as ProjectCaseStudyMedia } from '@/lib/project-data';

interface ProjectCaseStudyProps {
  title: string;
  media?: ProjectCaseStudyMedia;
}

const ProjectCaseStudy = ({ title, media }: ProjectCaseStudyProps) => {
  if (!media) return null;

  const caseStudyTitle = `${title} case study`;

  return (
    <section className="" aria-label={caseStudyTitle}>
      <div className="flex items-center justify-between gap-4">
        {/* <h2 className="text-4xl font-bold text-foreground pb-4">Case Study</h2> */}
      </div>

      {media.type === 'pdf' ? (
        <div className="overflow-hidden rounded-lg border border-border bg-muted">
          <iframe
            src={media.src}
            title={caseStudyTitle}
            className="h-[80vh] min-h-[480px] w-full"
          />
        </div>
      ) : (
        <figure className="overflow-hidden rounded-lg border border-border bg-muted">
          <img
            src={media.src}
            alt={media.alt ?? caseStudyTitle}
            loading="lazy"
            className="block h-auto w-full"
          />
        </figure>
      )}
    </section>
  );
};

export default ProjectCaseStudy;