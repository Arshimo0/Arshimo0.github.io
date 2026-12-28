import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, FileText, FolderGit2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export function AboutPage() {
  const { personal, research, education } = portfolioData;
  const primaryEducation = education[0];

  const quickLinks = [
    {
      to: '/cv',
      label: 'Curriculum Vitae',
      description: 'Web-based CV covering education, research, projects, skills, and languages.',
      icon: <FileText className="h-4 w-4 text-accent" aria-hidden="true" />,
    },
    {
      to: '/projects',
      label: 'Projects',
      description:
        'Detailed breakdowns of computer vision, RISC-V, architecture, and security work.',
      icon: <FolderGit2 className="h-4 w-4 text-accent" aria-hidden="true" />,
    },
    {
      to: '/experience',
      label: 'Experience',
      description: 'Backend engineering internship and undergraduate teaching assistant roles.',
      icon: <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />,
    },
  ];

  return (
    <div className="space-y-10">
      {/* Intro */}
      <section aria-label="Biography">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
          {personal.statusNote}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-text sm:text-4xl">About</h1>
        <p className="mt-3 text-base font-medium tracking-tight text-text-secondary sm:text-lg">
          {personal.role}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
          {personal.summary}
        </p>
      </section>

      {/* Quick Academic Highlight */}
      {primaryEducation && (
        <section
          aria-label="Academic highlight"
          className="grid divide-y divide-border rounded-lg border border-border bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          <div className="p-5">
            <p className="font-mono text-[11px] font-medium tracking-wider text-text-muted uppercase">
              Cumulative GPA
            </p>
            <p className="mt-1 font-mono text-xl font-semibold tracking-tight text-text tabular-nums">
              {primaryEducation.gpa}
              <span className="text-sm font-normal text-text-muted">
                {' '}
                / {primaryEducation.gpaScale}
              </span>
            </p>
          </div>
          <div className="p-5">
            <p className="font-mono text-[11px] font-medium tracking-wider text-text-muted uppercase">
              Cohort Standing
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xl font-semibold tracking-tight text-accent tabular-nums">
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              {primaryEducation.rankLabel}
            </p>
            <p className="mt-0.5 text-xs text-text-secondary">{primaryEducation.rankDetail}</p>
          </div>
          <div className="p-5">
            <p className="font-mono text-[11px] font-medium tracking-wider text-text-muted uppercase">
              Progress
            </p>
            <p className="mt-1 text-sm font-medium text-text tabular-nums">
              {primaryEducation.creditsCompleted}
            </p>
            <p className="mt-0.5 font-mono text-xs text-text-muted">
              {primaryEducation.institutionShort}
            </p>
          </div>
        </section>
      )}

      {/* Research Interests */}
      <section aria-labelledby="research-heading" className="border-t border-border pt-8">
        <h2 id="research-heading" className="text-lg font-semibold tracking-tight text-text">
          Research Interests
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-[15px]">
          {research.overview}
        </p>

        <ul className="mt-5 divide-y divide-border border-t border-border">
          {research.interests.map((interest, idx) => (
            <li
              key={interest.title}
              className="grid gap-1 py-4 sm:grid-cols-[2rem_minmax(0,1fr)] sm:items-baseline"
            >
              <span className="font-mono text-xs text-text-muted tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-text">{interest.title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-text-secondary">
                  {interest.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Explore More Links */}
      <section aria-labelledby="explore-heading" className="border-t border-border pt-8">
        <h2
          id="explore-heading"
          className="font-mono text-xs font-medium tracking-widest text-text-muted uppercase"
        >
          Explore
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {quickLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  {item.icon}
                  <ArrowRight
                    className="h-3.5 w-3.5 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-text"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-text">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
