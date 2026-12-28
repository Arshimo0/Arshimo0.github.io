import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TelegramIcon } from '@/components/ui/SocialIcons';
import { portfolioData } from '@/data/portfolio';
import { Container } from './Container';

export function Footer() {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-bg-subtle/40">
      <Container className="flex flex-col items-start justify-between gap-6 py-8 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-sm font-medium text-text">{personal.name}</p>
          <p className="font-mono text-xs text-text-muted">
            © {currentYear} · {personal.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${personal.links.email}`}
            aria-label={`Email ${personal.name}`}
            title={personal.links.email}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-text-secondary transition-colors hover:border-border-strong hover:text-text"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={personal.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-text-secondary transition-colors hover:border-border-strong hover:text-text"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={personal.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-text-secondary transition-colors hover:border-border-strong hover:text-text"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <a
            href={personal.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            title="Telegram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-text-secondary transition-colors hover:border-border-strong hover:text-text"
          >
            <TelegramIcon className="h-4 w-4" />
          </a>

          <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" aria-hidden="true" />

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-text"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </Container>
    </footer>
  );
}
