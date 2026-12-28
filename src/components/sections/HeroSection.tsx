import { useState } from 'react';
import { ArrowDownRight, FileDown, Mail, MapPin } from 'lucide-react';
import { Container } from '@/components/layout';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/SocialIcons';
import { portfolioData } from '@/data/portfolio';

export function HeroSection() {
  const { personal, education } = portfolioData;
  const primaryEducation = education[0];
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);

  const showAvatar = Boolean(personal.avatarUrl) && failedAvatarUrl !== personal.avatarUrl;
  const avatarLabel = personal.avatarAlt ?? `Portrait of ${personal.name}`;

  return (
    <section aria-label="Introduction" className="py-16 sm:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          {/* Primary introduction */}
          <div>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-border bg-bg-subtle sm:h-28 sm:w-28">
                {showAvatar ? (
                  <img
                    src={personal.avatarUrl}
                    alt={avatarLabel}
                    width={112}
                    height={112}
                    loading="eager"
                    decoding="async"
                    onError={() => setFailedAvatarUrl(personal.avatarUrl ?? null)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={avatarLabel}
                    className="flex h-full w-full items-center justify-center font-mono text-2xl font-semibold tracking-tight text-text-secondary select-none sm:text-3xl"
                  >
                    {personal.initials}
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-text-muted">
                  <span>{personal.statusNote}</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {personal.location}
                  </span>
                </div>

                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
                  {personal.name}
                </h1>

                <p className="mt-2.5 text-lg font-medium tracking-tight text-text-secondary sm:text-xl">
                  {personal.role}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary">
              {personal.summary}
            </p>

            {/* Primary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={personal.links.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-md bg-text px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-border-strong hover:bg-surface-hover"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Social and contact links */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <a
                href={personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-text"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-text"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personal.links.email}`}
                className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-text"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-[13px]">{personal.links.email}</span>
              </a>
            </div>
          </div>

          {/* Academic snapshot (hairline key-value list) */}
          {primaryEducation && (
            <aside
              aria-label="Academic snapshot"
              className="border-t border-border pt-6 lg:mt-9 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
            >
              <p className="font-mono text-[11px] font-medium tracking-widest text-text-muted uppercase">
                Snapshot
              </p>
              <dl className="mt-4 divide-y divide-border text-sm">
                <div className="pb-3">
                  <dt className="font-mono text-xs text-text-muted">Institution</dt>
                  <dd className="mt-0.5 font-medium text-text">
                    {primaryEducation.institutionShort} · {primaryEducation.degree}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono text-xs text-text-muted">Cumulative GPA</dt>
                  <dd className="mt-0.5 font-mono font-medium text-text tabular-nums">
                    {primaryEducation.gpa}
                    <span className="text-text-muted"> / {primaryEducation.gpaScale}</span>
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono text-xs text-text-muted">Cohort Standing</dt>
                  <dd className="mt-0.5 font-medium text-text tabular-nums">
                    <span className="text-accent">{primaryEducation.rankLabel}</span>
                    <span className="block text-xs font-normal text-text-secondary">
                      {primaryEducation.rankDetail}
                    </span>
                  </dd>
                </div>
                <div className="pt-3">
                  <dt className="font-mono text-xs text-text-muted">Focus Areas</dt>
                  <dd className="mt-0.5 font-medium text-text">AI · Vision · Systems</dd>
                </div>
              </dl>
            </aside>
          )}
        </div>
      </Container>
    </section>
  );
}
