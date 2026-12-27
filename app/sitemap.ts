import type { MetadataRoute } from "next";
import { getAllPosts, getProjectSlugs } from "@/lib/content";
import { navLinks } from "@/lib/nav";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navLinks.map(({ href }) => (href === "/" ? "/" : `${href}/`));
  const projects = getProjectSlugs().map((slug) => `/projects/${slug}/`);

  return [
    ...[...pages, ...projects].map((path) => ({ url: site.url + path })),
    ...getAllPosts().map((post) => ({
      url: `${site.url}/blog/${post.slug}/`,
      ...(post.date && { lastModified: post.date }),
    })),
  ];
}
