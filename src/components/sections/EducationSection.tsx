import { Award, GraduationCap, MapPin } from 'lucide-react';
import { Container } from '@/components/layout';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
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

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className="scroll-mt-16 border-t border-border py-16 sm:py-20">
      <Container>
        <SectionHeader
          index="02"
          label="Education"
          title="Academic Background & Honors"
          description="Strong quantitative and systems foundation with consistent top-quintile standing in Computer Engineering."
        />

        <div className="space-y-6">
          {education.map((entry) => {
            const progressPercent = parseCreditProgress(entry.creditsCompleted);

            return (
              <article
                key={`${entry.institution}-${entry.degree}`}
                className="rounded-lg border border-border bg-surface p-6 sm:p-8"
              >
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <h3 className="text-lg font-semibold tracking-tight text-text sm:text-xl">
                        {entry.degree}
                      </h3>
                    </div>
                    <p className="text-sm font-medium text-text-secondary sm:text-base">
                      {entry.institution}
                    </p>
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {entry.location}
                    </p>
                  </div>

                  <p className="shrink-0 self-start rounded-md border border-border bg-bg-subtle px-2.5 py-1 font-mono text-xs text-text-secondary tabular-nums">
                    {entry.expectedGraduation}
                  </p>
                </div>

                {/* Academic metrics & honors strip */}
                <div className="mt-8 grid divide-y divide-border border-t border-b border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="py-5 sm:pr-6">
                    <p className="font-mono text-[11px] font-medium tracking-wider text-text-muted uppercase">
                      Cumulative GPA
                    </p>
                    <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-text tabular-nums sm:text-3xl">
                      {entry.gpa}
                      <span className="text-base font-normal text-text-muted">
                        {' '}
                        / {entry.gpaScale}
                      </span>
                    </p>
                  </div>

                  <div className="py-5 sm:px-6">
                    <p className="font-mono text-[11px] font-medium tracking-wider text-text-muted uppercase">
                      Academic Honor
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <Award className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="font-mono text-2xl font-semibold tracking-tight text-accent tabular-nums sm:text-3xl">
                        {entry.rankLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-text-secondary">{entry.rankDetail}</p>
                  </div>

                  <div className="py-5 sm:pl-6">
                    <p className="font-mono text-[11px] font-medium tracking-wider text-text-muted uppercase">
                      Degree Progress
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-text tabular-nums">
                      {entry.creditsCompleted}
                    </p>
                    {progressPercent !== null && (
                      <div className="mt-3 flex items-center gap-3">
                        <div
                          className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"
                          role="progressbar"
                          aria-valuenow={progressPercent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label="Degree credits completed"
                        >
                          <div
                            className="h-full rounded-full bg-accent transition-all duration-300"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-text-muted tabular-nums">
                          {progressPercent}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Selected coursework */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <span className="shrink-0 font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                    Selected Coursework
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {entry.coursework.map((course) => (
                      <Badge key={course}>{course}</Badge>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
