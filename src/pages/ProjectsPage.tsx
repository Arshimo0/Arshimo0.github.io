import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { GitHubIcon } from '@/components/ui/SocialIcons';
import { portfolioData } from '@/data/portfolio';
import type { ProjectCategory } from '@/types/portfolio';

type FilterValue = 'All' | ProjectCategory;

export function ProjectsPage() {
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
    <div>
      <PageHeader
        eyebrow="Projects"
        title="Research & Engineering Projects"
        description="Selected computer vision studies, systems builds, and architecture work. Select any project to read its full breakdown."
      />

      {/* Category filter bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-1.5"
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

      {/* Project cards grid */}
      <div className="grid gap-5 sm:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-border-strong"
          >
            {/* Meta row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={project.isThesis ? 'accent' : 'neutral'}>
                  {project.isThesis ? 'B.Sc. Thesis' : project.category}
                </Badge>
                {project.featured && !project.isThesis && (
                  <span className="font-mono text-[11px] font-medium text-accent">Featured</span>
                )}
              </div>
              <time className="font-mono text-xs text-text-muted tabular-nums">{project.date}</time>
            </div>

            {/* Title (navigates to detail page) */}
            <h2 className="mt-4 text-base font-semibold tracking-tight text-text sm:text-lg">
              <Link
                to={`/projects/${project.slug}`}
                className="transition-colors hover:text-accent"
              >
                {project.title}
              </Link>
            </h2>

            {/* Brief summary */}
            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">{project.summary}</p>

            {/* Tech tags */}
            <div className="my-5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>

            {/* Footer actions */}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text transition-colors hover:text-accent"
              >
                <span>View details</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              {project.links.repo ? (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-text"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                  <GitHubIcon className="h-3.5 w-3.5 opacity-60" />
                  <span>Repo pending</span>
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
