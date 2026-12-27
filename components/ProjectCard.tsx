import Link from "next/link";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Tag } from "@/components/Tag";
import type { ProjectMeta } from "@/lib/content";

export function ProjectCard({ project }: { project: ProjectMeta }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-white/40 p-5 transition-colors duration-150 hover:border-accent/50">
      <h3 className="text-base font-semibold text-slate-ink">
        <Link href={`/projects/${project.slug}`} className="hover:text-accent">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-ink/70">
        {project.description}
      </p>

      {project.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center gap-4">
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Details about ${project.title}`}
          className="link-accent font-mono text-xs"
        >
          Details →
        </Link>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
