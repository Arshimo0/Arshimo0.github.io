import { MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { portfolioData } from '@/data/portfolio';

export function ExperiencePage() {
  const { experience } = portfolioData;

  return (
    <div>
      <PageHeader
        eyebrow="Experience"
        title="Industry & Teaching"
        description="Backend architecture internship experience and undergraduate teaching roles at Isfahan University of Technology."
      />

      <ol className="divide-y divide-border">
        {experience.map((item) => (
          <li
            key={item.id}
            className="grid gap-4 py-8 first:pt-2 last:pb-0 md:grid-cols-[12.5rem_minmax(0,1fr)] md:gap-8"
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
                <Badge variant={item.type === 'Industry' ? 'accent' : 'neutral'}>{item.type}</Badge>
              </div>
            </div>

            {/* Role details */}
            <div>
              <h2 className="text-base font-semibold tracking-tight text-text sm:text-lg">
                {item.role}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-text-secondary">{item.organization}</p>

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
    </div>
  );
}
