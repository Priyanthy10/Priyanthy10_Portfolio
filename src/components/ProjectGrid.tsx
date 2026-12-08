import { ArrowUpRight, Github } from "lucide-react";
import { TechLogo } from "@/components/TechLogo";

export interface ProjectItem {
  n: string;
  name: string;
  sub: string;
  date: string;
  tech: string[];
  points: string[];
  /** Replace with your imported project homepage screenshot later */
  coverImage: string;
  /** GitHub repository URL opened when the project card is clicked */
  repoUrl: string;
}

/** Responsive project grid where every card displays a homepage cover and links to its GitHub repo. */
export function ProjectGrid({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <a
          key={p.n}
          href={p.repoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${p.name} GitHub repository`}
          className="reveal group flex flex-col overflow-hidden rounded-sm border border-foreground/25 bg-card text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:bg-background"
        >
          {/* Project homepage cover image */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-foreground/20 bg-muted">
            <img
              src={p.coverImage}
              alt={`${p.name} homepage preview`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-sm border border-foreground/25 bg-background/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-foreground backdrop-blur-sm">
              <Github className="h-3 w-3" /> Repo
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-widest text-foreground/75">
                <span>{p.n}</span>
                <span>{p.date}</span>
              </div>
              <h3 className="mt-2.5 font-display text-3xl leading-none text-foreground sm:text-4xl">
                {p.name}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-primary">{p.sub}</p>
              {p.points[0] && (
                <p className="mt-2.5 text-xs leading-relaxed text-foreground/85">{p.points[0]}</p>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-foreground/20 bg-secondary px-2 py-0.5 font-mono text-[10px] font-medium text-foreground"
                  >
                    <TechLogo name={t} />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-foreground/20 pt-3.5 font-mono text-xs font-bold uppercase tracking-widest text-foreground">
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
