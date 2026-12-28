import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { GitHubIcon } from '@/components/ui/SocialIcons';
import { portfolioData } from '@/data/portfolio';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = portfolioData;

  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  if (!project) {
    return (
      <div className="space-y-4 py-8">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
          Not Found
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          Project not found
        </h1>
        <p className="max-w-lg text-sm leading-relaxed text-text-secondary">
          The project you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/projects"
          className="mt-2 inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-border-strong hover:bg-surface-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>
      </div>
    );
  }

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : undefined;

  return (
    <article className="space-y-8">
      {/* Back navigation */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text-secondary transition-colors hover:text-text"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant={project.isThesis ? 'accent' : 'neutral'}>
            {project.isThesis ? 'B.Sc. Thesis' : project.category}
          </Badge>
          {project.featured && !project.isThesis && (
            <span className="font-mono text-xs font-medium text-accent">Featured</span>
          )}
          <span className="text-text-muted" aria-hidden="true">
            ·
          </span>
          <time className="font-mono text-xs text-text-muted tabular-nums">{project.date}</time>
        </div>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary">
          {project.summary}
        </p>

        {/* External links */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {project.links.repo ? (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-text px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-md border border-border bg-bg-subtle px-3 py-1.5 font-mono text-xs text-text-muted">
              <GitHubIcon className="h-3.5 w-3.5 opacity-70" />
              <span>Repository link pending</span>
            </span>
          )}

          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Paper / Demo</span>
            </a>
          )}
        </div>
      </header>

      {/* Overview */}
      <section aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="text-lg font-semibold tracking-tight text-text">
          Overview
        </h2>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-[15px]">
          {project.overview}
        </p>
      </section>

      {/* Architecture / Approach */}
      <section aria-labelledby="approach-heading" className="border-t border-border pt-7">
        <h2 id="approach-heading" className="text-lg font-semibold tracking-tight text-text">
          Architecture &amp; Approach
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
          {project.architectureOrApproach.map((step) => (
            <li key={step} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                aria-hidden="true"
              />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Key Highlights */}
      <section aria-labelledby="highlights-heading" className="border-t border-border pt-7">
        <h2 id="highlights-heading" className="text-lg font-semibold tracking-tight text-text">
          Key Highlights
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
          {project.keyHighlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tech Stack */}
      <section aria-labelledby="stack-heading" className="border-t border-border pt-7">
        <h2 id="stack-heading" className="text-lg font-semibold tracking-tight text-text">
          Tech Stack
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </section>

      {/* Previous / Next Project navigation */}
      {(previousProject || nextProject) && (
        <nav
          aria-label="Project pagination"
          className="grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
        >
          <div>
            {previousProject && (
              <Link
                to={`/projects/${previousProject.slug}`}
                className="group flex h-full flex-col rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-hover"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-text-muted uppercase">
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  Previous Project
                </span>
                <span className="mt-1.5 text-sm font-semibold text-text group-hover:text-accent">
                  {previousProject.title}
                </span>
              </Link>
            )}
          </div>

          <div>
            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group flex h-full flex-col items-end rounded-lg border border-border bg-surface p-4 text-right transition-colors hover:border-border-strong hover:bg-surface-hover"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-text-muted uppercase">
                  Next Project
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1.5 text-sm font-semibold text-text group-hover:text-accent">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}
