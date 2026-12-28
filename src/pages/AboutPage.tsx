import { Link } from 'react-router-dom';
import { portfolioData } from '@/data/portfolio';

const inlineLinkClass =
  'text-accent underline-offset-4 transition-colors hover:text-accent-hover hover:underline';

export function AboutPage() {
  const { aboutParagraphs, personal } = portfolioData;

  return (
    <article aria-labelledby="about-heading" className="max-w-2xl">
      <h1
        id="about-heading"
        className="text-3xl font-semibold tracking-tight text-text sm:text-4xl"
      >
        About
      </h1>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-text-secondary">
        {aboutParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <p>
          See{' '}
          <Link to="/cv" className={inlineLinkClass}>
            CV
          </Link>{' '}
          for my background,{' '}
          <Link to="/projects" className={inlineLinkClass}>
            Projects
          </Link>{' '}
          for my work,{' '}
          <Link to="/experience" className={inlineLinkClass}>
            Experience
          </Link>{' '}
          for my roles, and{' '}
          <a
            href={personal.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLinkClass}
          >
            GitHub
          </a>{' '}
          for the code.
        </p>
      </div>
    </article>
  );
}
