import type { ProjectMeta } from "@/lib/content";

export function ProjectLinks({ project }: { project: ProjectMeta }) {
  if (!project.github && !project.demo) return null;

  return (
    <div className="flex items-center gap-4 font-mono text-xs">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="link-accent"
        >
          GitHub →
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          className="link-accent"
        >
          Live demo →
        </a>
      )}
    </div>
  );
}
