import { PageText } from "@/components/Mdx";
import { readContentFile } from "@/lib/content";
import { pageMetadata, site } from "@/lib/site";

type Role = {
  title: string;
  meta?: string;
  date: string;
  length?: string;
  location?: string;
  description: string;
  skills?: string[];
};

type Company = { org: string; duration?: string; roles: Role[] };

type Education = {
  school: string;
  program: string;
  date: string;
  activities?: string[];
};

const { data, content } = readContentFile("pages/about.md");
const skills: string[] = data.skills;
const experience: Company[] = data.experience;
const education: Education[] = data.education;

export const metadata = pageMetadata({
  title: "About",
  description: data.description,
  path: "/about/",
});

function SkillTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-slate-ink/65">
      {children}
    </span>
  );
}

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="text-3xl font-bold">About</h1>
        <div className="max-w-prose space-y-4 leading-relaxed text-slate-ink/80">
          <PageText source={content} />
        </div>
        <a
          href={site.cv}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium text-slate-ink transition-colors duration-150 hover:border-accent/50 hover:text-accent"
        >
          Download CV (PDF)
          <span aria-hidden="true">↓</span>
        </a>
      </header>

      {/* Skills */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Skills &amp; tools</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-line px-3 py-1 font-mono text-xs text-slate-ink/70"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Experience | Education */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.6fr_1fr]">
        {/* Experience */}
        <section className="space-y-6">
          <h2 className="text-xl font-semibold">Experience</h2>
          <div className="space-y-8">
            {experience.map((company) => (
              <div key={company.org} className="space-y-4">
                <div>
                  <p className="font-medium text-slate-ink">{company.org}</p>
                  {company.duration && (
                    <p className="font-mono text-xs text-slate-ink/65">
                      {company.duration}
                    </p>
                  )}
                </div>

                <ol
                  className={
                    company.roles.length > 1
                      ? "space-y-5 border-l border-line pl-6"
                      : "space-y-5"
                  }
                >
                  {company.roles.map((role) => (
                    <li key={role.title + role.date} className="relative">
                      {company.roles.length > 1 && (
                        <span className="absolute -left-[1.84rem] top-1.5 h-2 w-2 rounded-full bg-accent" />
                      )}
                      <p className="font-medium text-slate-ink">{role.title}</p>
                      {role.meta && (
                        <p className="text-sm text-slate-ink/70">{role.meta}</p>
                      )}
                      <p className="font-mono text-xs text-slate-ink/65">
                        {role.date}
                        {role.length ? ` · ${role.length}` : ""}
                        {role.location ? ` · ${role.location}` : ""}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-ink/80">
                        {role.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {(role.skills ?? []).map((skill) => (
                          <SkillTag key={skill}>{skill}</SkillTag>
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-6">
          <h2 className="text-xl font-semibold">Education</h2>
          <div className="space-y-8">
            {education.map((edu) => (
              <div key={edu.school} className="space-y-2">
                <p className="font-medium text-slate-ink">{edu.school}</p>
                <p className="text-sm text-slate-ink/80">{edu.program}</p>
                <p className="font-mono text-xs text-slate-ink/65">{edu.date}</p>
                {edu.activities && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {edu.activities.map((activity) => (
                      <SkillTag key={activity}>{activity}</SkillTag>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
