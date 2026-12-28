import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="space-y-4 py-8">
      <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">404</p>
      <h1 className="text-3xl font-semibold tracking-tight text-text">Page not found</h1>
      <p className="max-w-lg text-sm leading-relaxed text-text-secondary">
        The page you requested could not be found. Use the navigation bar or return to the overview.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-md bg-text px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to About</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-border-strong hover:bg-surface-hover"
        >
          Browse Projects
        </Link>
      </div>
    </div>
  );
}
