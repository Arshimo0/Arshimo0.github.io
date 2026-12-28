import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { portfolioData } from '@/data/portfolio';

function parseCreditProgress(creditsCompleted: string): number | null {
  const match = creditsCompleted.match(/(\d+)\s*\/\s*(\d+)/);
  if (!match) {
    return null;
  }
  const completed = Number(match[1]);
  const total = Number(match[2]);
  if (!Number.isFinite(completed) || !Number.isFinite(total) || total <= 0) {
    return null;
  }
  return Math.min(100, Math.max(0, Math.round((completed / total) * 100)));
}

interface CVSectionProps {
  index: string;
  title: string;
  borderTop?: boolean;
  children: React.ReactNode;
}

function CVSection({ index, title, borderTop = true, children }: CVSectionProps) {
  return (
    <section className={borderTop ? 'border-t border-border pt-8' : 'pt-0'}>
      <h2 className="flex items-baseline gap-2.5 text-lg font-semibold tracking-tight text-text">
        <span className="font-mono text-xs font-medium text-accent tabular-nums">{index}</span>
        <span>{title}</span>
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function CVPage() {
  const { education, research, researchExperience, projects, experience, skills, languages } =
    portfolioData;

  return (
    <article className="space-y-8">
      <PageHeader
        eyebrow="Curriculum Vitae"
        title="Web CV"
        description="Structured academic and engineering curriculum vitae maintained directly on the web."
      />

      {/* 1. Education */}
      <CVSection index="01" title="Education" borderTop={false}>
        <div className="space-y-5">
          {education.map((entry) => {
            const progressPercent = parseCreditProgress(entry.creditsCompleted);
            return (
              <div
                key={`${entry.institution}-${entry.degree}`}
                className="rounded-lg border border-border bg-surface p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-base font-semibold text-text">{entry.degree}</h3>
                    <p className="text-sm text-text-secondary">
                      {entry.institution} · {entry.location}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-text-muted tabular-nums">
                    {entry.expectedGraduation}
                  </span>
                </div>

                <dl className="mt-4 grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[11px] text-text-muted uppercase">GPA</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-text tabular-nums">
                      {entry.gpa} / {entry.gpaScale}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] text-text-muted uppercase">Standing</dt>
                    <dd className="mt-0.5 text-sm text-text">
                      <span className="font-mono font-semibold text-accent">{entry.rankLabel}</span>{' '}
                      <span className="text-xs text-text-secondary">({entry.rankDetail})</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] text-text-muted uppercase">Credits</dt>
                    <dd className="mt-0.5 text-xs text-text-secondary tabular-nums">
                      {entry.creditsCompleted}
                      {progressPercent !== null && (
                        <span className="ml-1.5 font-mono text-text-muted">
                          ({progressPercent}%)
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                  <span className="mr-1 font-mono text-[11px] text-text-muted uppercase">
                    Selected Coursework:
                  </span>
                  {entry.coursework.map((course) => (
                    <Badge key={course}>{course}</Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </CVSection>

      {/* 2. Research Interests */}
      <CVSection index="02" title="Research Interests">
        <p className="text-sm leading-relaxed text-text-secondary">{research.overview}</p>
        <ul className="mt-3 space-y-1.5 text-sm text-text-secondary">
          {research.interests.map((interest) => (
            <li key={interest.title} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong"
                aria-hidden="true"
              />
              <span>
                <strong className="font-medium text-text">{interest.title}:</strong>{' '}
                {interest.description}
              </span>
            </li>
          ))}
        </ul>
      </CVSection>

      {/* 3. Research Experience */}
      <CVSection index="03" title="Research Experience">
        <ul className="divide-y divide-border">
          {researchExperience.map((item) => (
            <li key={item.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-sm font-semibold text-text sm:text-[15px]">{item.title}</h3>
                <span className="shrink-0 font-mono text-xs text-text-muted tabular-nums">
                  {item.period}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-text-secondary">{item.affiliation}</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.summary}</p>
              <ul className="mt-2 space-y-1 text-sm text-text-secondary">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
                {item.projectSlug && (
                  <Link
                    to={`/projects/${item.projectSlug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>Project details</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </CVSection>

      {/* 4. Projects */}
      <CVSection index="04" title="Projects">
        <ul className="divide-y divide-border">
          {projects.map((project) => (
            <li key={project.slug} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <Link
                  to={`/projects/${project.slug}`}
                  className="group inline-flex items-baseline gap-1.5 text-sm font-semibold text-text transition-colors hover:text-accent sm:text-[15px]"
                >
                  <span>{project.title}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </Link>
                <span className="shrink-0 font-mono text-xs text-text-muted tabular-nums">
                  {project.date}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">{project.summary}</p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
                {project.links.repo && (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-text-secondary transition-colors hover:text-text"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </CVSection>

      {/* 5. Experience */}
      <CVSection index="05" title="Experience">
        <ul className="divide-y divide-border">
          {experience.map((item) => (
            <li key={item.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-sm font-semibold text-text sm:text-[15px]">
                  {item.role} <span className="font-normal text-text-muted">·</span>{' '}
                  <span className="font-medium text-text-secondary">{item.organization}</span>
                </h3>
                <span className="shrink-0 font-mono text-xs text-text-muted tabular-nums">
                  {item.period}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-xs text-text-muted">{item.location}</p>
              <ul className="mt-2 space-y-1 text-sm text-text-secondary">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </CVSection>

      {/* 6. Technical Skills */}
      <CVSection index="06" title="Technical Skills">
        <dl className="divide-y divide-border border-t border-b border-border">
          {skills.map((group) => (
            <div
              key={group.category}
              className="grid gap-2 py-3.5 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
            >
              <dt className="text-sm font-semibold text-text">{group.category}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </CVSection>

      {/* 7. Languages */}
      <CVSection index="07" title="Languages">
        <dl className="grid gap-4 sm:grid-cols-2">
          {languages.map((lang) => (
            <div key={lang.name} className="rounded-lg border border-border bg-surface p-4">
              <dt className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-text">{lang.name}</span>
                <span className="font-mono text-xs font-medium text-accent">
                  {lang.proficiency}
                </span>
              </dt>
              {lang.note && <dd className="mt-1 text-xs text-text-secondary">{lang.note}</dd>}
            </div>
          ))}
        </dl>
      </CVSection>
    </article>
  );
}
