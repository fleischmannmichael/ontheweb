import type { Metadata } from "next";
import { readContentFile } from "@/lib/content";

const { data } = readContentFile("site.md");

function text(field: string): string {
  if (!data[field]) throw new Error(`content/site.md: "${field}" is missing`);
  return String(data[field]);
}

export const site = {
  // Wording, edited in content/site.md.
  name: text("name"),
  fullName: text("fullName"),
  status: text("status"),
  location: text("location"),
  description: text("description"),

  // Links, edited here.
  url: "https://michaelfleischmann.xyz",
  email: "fleischmannmichaelje@gmail.com",
  github: "https://github.com/fleischmannmichael",
  linkedin: "https://www.linkedin.com/in/michael-fleischmann-970698305/",
  cv: "https://drive.google.com/file/d/1o41Ca_MWcS7llixUSKuQjb5EF5g_vawa/view?usp=sharing",
  // Display handles (without the full URL) for compact link labels.
  githubHandle: "fleischmannmichael",
  linkedinHandle: "michael-fleischmann",
};

export const siteTitle = `${site.fullName} — ${site.status}`;

/** Search and link-preview metadata for one page. `path` ends with a slash. */
export function pageMetadata({
  title,
  description = site.description,
  path,
  type = "website",
}: {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title ? `${title} — ${site.fullName}` : siteTitle;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.fullName,
      type,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: site.fullName }],
    },
    twitter: { card: "summary_large_image" },
  };
}
