import { Container } from '@/components/layout';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { portfolioData } from '@/data/portfolio';

export function AboutSection() {
  const { research } = portfolioData;

  return (
    <section id="about" className="scroll-mt-16 border-t border-border py-16 sm:py-20">
      <Container>
        <SectionHeader
          index="01"
          label="About"
          title="Research Interests"
          description={research.overview}
        />

        <div className="grid divide-y divide-border border-t border-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {research.interests.map((interest, idx) => (
            <article
              key={interest.title}
              className="py-6 first:pt-6 last:pb-0 md:px-6 md:py-6 md:first:pt-6 md:first:pl-0 md:last:pr-0 md:last:pb-6"
            >
              <span className="font-mono text-xs text-text-muted tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-text">
                {interest.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {interest.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
