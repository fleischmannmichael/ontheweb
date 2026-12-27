import { PageText } from "@/components/Mdx";
import { formatDate, readContentFile, toDateString } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Now",
  description: "What I'm currently focused on.",
  path: "/now/",
});

export default function NowPage() {
  const { data, content } = readContentFile("pages/now.md");

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Now</h1>
        <p className="font-mono text-xs text-slate-ink/65">
          Last updated: {formatDate(toDateString(data.updated, "pages/now.md"))}
        </p>
        <p className="max-w-prose text-slate-ink/70">
          A snapshot of what I&apos;m focused on right now.
        </p>
      </header>

      <div className="max-w-prose space-y-3 leading-relaxed text-slate-ink/80">
        <PageText source={content} />
      </div>
    </div>
  );
}
