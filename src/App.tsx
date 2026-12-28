import { Container, Layout } from '@/components/layout';
import { portfolioData } from '@/data/portfolio';

function App() {
  return (
    <Layout>
      <Container className="py-20">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
          Phase 02 · Data Layer &amp; Core Layout
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          {portfolioData.personal.name}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary">
          {portfolioData.personal.role}. The typed data layer, light/dark theme hook, sticky
          navigation bar, responsive container, and footer are in place.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {portfolioData.navItems.map((item) => (
            <section
              key={item.href}
              id={item.href.slice(1)}
              className="scroll-mt-24 rounded-lg border border-dashed border-border bg-surface p-6"
            >
              <p className="font-mono text-xs text-text-muted">{item.href}</p>
              <h2 className="mt-1 text-base font-medium text-text">{item.label} Section</h2>
              <p className="mt-1 text-sm text-text-secondary">
                Placeholder anchor — scheduled for upcoming phase.
              </p>
            </section>
          ))}
        </div>
      </Container>
    </Layout>
  );
}

export default App;
