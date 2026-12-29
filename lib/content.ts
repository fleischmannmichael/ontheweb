import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const CONTENT_DIR = path.join(process.cwd(), "content");
const POSTS_DIR = path.join(CONTENT_DIR, "posts");
const PROJECTS_DIR = path.join(CONTENT_DIR, "projects");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  description: string;
  readingTime: string;
}

export interface Post extends PostMeta {
  content: string;
}

export interface ProjectMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  categories: string[];
  github: string;
  demo: string;
  featured: boolean;
}

export interface Project extends ProjectMeta {
  content: string;
}

/** Reads one file under content/, e.g. "pages/now.md". */
export function readContentFile(file: string) {
  // The empty options object turns off gray-matter's cache, which would
  // otherwise hide edits while `npm run dev` is running.
  return matter(fs.readFileSync(path.join(CONTENT_DIR, file), "utf8"), {});
}

/**
 * Returns a frontmatter date as YYYY-MM-DD. YAML turns an unquoted date into a
 * Date object, so accept both, and stop the build on anything unreadable.
 */
export function toDateString(value: unknown, file: string): string {
  if (!value) return "";
  const text =
    value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || isNaN(Date.parse(text))) {
    throw new Error(`content/${file}: "${text}" is not a YYYY-MM-DD date`);
  }
  return text;
}

function readMdxFiles(dir: string): { slug: string; raw: string }[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => ({
      slug: file.replace(/\.mdx?$/, ""),
      raw: fs.readFileSync(path.join(dir, file), "utf8"),
    }))
    // "draft: true" keeps a post or project off the site.
    .filter(({ raw }) => !matter(raw).data.draft);
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

export function getAllPosts(): Post[] {
  return readMdxFiles(POSTS_DIR)
    .map(({ slug, raw }) => {
      const { data, content } = matter(raw);
      return {
        slug,
        title: data.title ?? slug,
        date: toDateString(data.date, `posts/${slug}`),
        tags: data.tags ?? [],
        description: data.description ?? "",
        readingTime: readingTime(content).text,
        content,
      } satisfies Post;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllPostMeta(): PostMeta[] {
  // Strip the heavy `content` field for list views.
  return getAllPosts().map(({ content: _content, ...meta }) => meta);
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getPostSlugs(): string[] {
  return readMdxFiles(POSTS_DIR).map(({ slug }) => slug);
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export function getAllProjects(): Project[] {
  return readMdxFiles(PROJECTS_DIR)
    .map(({ slug, raw }) => {
      const { data, content } = matter(raw);
      return {
        slug,
        title: data.title ?? slug,
        date: toDateString(data.date, `projects/${slug}`),
        description: data.description ?? "",
        tags: data.tags ?? [],
        categories: data.categories ?? [],
        github: data.github ?? "",
        demo: data.demo ?? "",
        featured: Boolean(data.featured),
        content,
      } satisfies Project;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getProjectSlugs(): string[] {
  return readMdxFiles(PROJECTS_DIR).map(({ slug }) => slug);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((project) => project.featured);
}

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

export function formatDate(date: string): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
