import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GitHubIcon } from '@/components/ui/SocialIcons';
import { portfolioData } from '@/data/portfolio';
import type { ProjectCategory } from '@/types/portfolio';

type FilterValue = 'All' | ProjectCategory;

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const categories = useMemo<FilterValue[]>(() => {
    const unique = Array.from(new Set(projects.map((project) => project.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, projects]);

  const countFor = (category: FilterValue) =>
    category === 'All'
      ? projects.length
      : projects.filter((project) => project.category === category).length;

  return (
    <section id="projects" className="scroll-mt-16 border-t border-border py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="04"
            label="Projects"
            title="Research & Engineering Projects"
            description="Selected coursework, systems engineering builds, and empirical computer vision studies. Filter by focus area below."
          />

          {/* Category filter bar */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="-mt-4 mb-8 flex flex-wrap gap-1.5 lg:mt-0 lg:mb-10 lg:justify-end"
          >
            {categories.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={isActive}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-text bg-text text-bg'
                      : 'border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      isActive ? 'opacity-75' : 'text-text-muted'
                    }`}
                  >
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const primaryUrl = project.repoUrl ?? project.demoUrl;

            return (
              <article
                key={project.id}
                className="group flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                {/* Metadata header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={project.isThesis ? 'accent' : 'neutral'}>
                      {project.isThesis ? 'B.Sc. Thesis' : project.category}
                    </Badge>
                    {project.featured && !project.isThesis && (
                      <span className="font-mono text-[11px] font-medium text-accent">
                        Featured
                      </span>
                    )}
                  </div>
                  <time className="font-mono text-xs text-text-muted tabular-nums">
                    {project.date}
                  </time>
                </div>

                {/* Title */}
                <h3 className="mt-4 text-base font-semibold tracking-tight text-text sm:text-lg">
                  {primaryUrl ? (
                    <a
                      href={primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 transition-colors hover:text-accent"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                {/* Summary */}
                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                  {project.summary}
                </p>

                {/* Key technical highlights */}
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-text-secondary">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="my-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>

                {/* Card footer actions */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text transition-colors hover:text-accent"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                      <GitHubIcon className="h-3.5 w-3.5 opacity-60" />
                      <span>Repository link pending</span>
                    </span>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-text-secondary transition-colors hover:text-text"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Paper / Demo</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
