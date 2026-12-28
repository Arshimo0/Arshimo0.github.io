import { MapPin } from 'lucide-react';
import { Container } from '@/components/layout';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { portfolioData } from '@/data/portfolio';

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="scroll-mt-16 border-t border-border py-16 sm:py-20">
      <Container>
        <SectionHeader
          index="03"
          label="Experience"
          title="Industry & Teaching"
          description="Hands-on backend architecture experience and undergraduate teaching roles in software engineering and programming fundamentals."
        />

        <ol className="divide-y divide-border border-t border-border">
          {experience.map((item) => (
            <li
              key={item.id}
              className="grid gap-4 py-8 first:pt-8 last:pb-0 md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-10"
            >
              {/* Timeline metadata */}
              <div className="space-y-2">
                <p className="font-mono text-xs font-medium text-text-secondary tabular-nums">
                  {item.period}
                </p>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.location}
                </p>
                <div className="pt-0.5">
                  <Badge variant={item.type === 'Industry' ? 'accent' : 'neutral'}>
                    {item.type}
                  </Badge>
                </div>
              </div>

              {/* Role details */}
              <div>
                <h3 className="text-base font-semibold tracking-tight text-text sm:text-lg">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-text-secondary">
                  {item.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                  {item.summary}
                </p>

                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-text-secondary">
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

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
