import { Container } from '@/components/layout';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { portfolioData } from '@/data/portfolio';

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="scroll-mt-16 border-t border-border py-16 sm:py-20">
      <Container>
        <SectionHeader
          index="05"
          label="Skills"
          title="Technical Stack"
          description="Languages, computer vision tooling, systems foundations, and backend engineering technologies used across academic and industry work."
        />

        <dl className="divide-y divide-border border-t border-b border-border">
          {skills.map((group) => (
            <div
              key={group.category}
              className="grid gap-3 py-5 md:grid-cols-[15rem_minmax(0,1fr)] md:items-baseline md:gap-8"
            >
              <dt className="text-sm font-semibold tracking-tight text-text">{group.category}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
