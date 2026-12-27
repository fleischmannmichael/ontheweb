import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mdx } from "@/components/Mdx";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Tag } from "@/components/Tag";
import { getAllProjects, getProjectSlugs } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getAllProjects().find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}/`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getAllProjects().find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-prose">
      <header className="space-y-4 border-b border-line pb-6">
        <h1 className="text-3xl font-bold leading-tight">{project.title}</h1>
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
        <ProjectLinks project={project} />
      </header>

      <div className="mt-8">
        <Mdx source={project.content} />
      </div>

      <nav className="mt-12 border-t border-line pt-6 font-mono text-xs">
        <Link href="/projects" className="text-slate-ink/65 hover:text-accent">
          ← All projects
        </Link>
      </nav>
    </article>
  );
}
