import { Container, Layout } from '@/components/layout';
import {
  AboutSection,
  EducationSection,
  ExperienceSection,
  HeroSection,
} from '@/components/sections';
import { portfolioData } from '@/data/portfolio';

const upcomingNavItems = portfolioData.navItems.filter(
  (item) => item.href === '#projects' || item.href === '#skills',
);

function App() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />

      {/* Temporary anchors for Phase 5 */}
      <Container className="border-t border-border py-14">
        <div className="grid gap-4 sm:grid-cols-2">
          {upcomingNavItems.map((item) => (
            <section
              key={item.href}
              id={item.href.slice(1)}
              className="scroll-mt-24 rounded-lg border border-dashed border-border bg-surface p-5"
            >
              <p className="font-mono text-xs text-text-muted">{item.href}</p>
              <h2 className="mt-1 text-sm font-medium text-text">{item.label} Section</h2>
              <p className="mt-1 text-xs text-text-secondary">
                Placeholder anchor — scheduled for Phase 5.
              </p>
            </section>
          ))}
        </div>
      </Container>
    </Layout>
  );
}

export default App;
