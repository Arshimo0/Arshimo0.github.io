import { useState } from 'react';
import { Building2, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TelegramIcon } from '@/components/ui/SocialIcons';
import { portfolioData } from '@/data/portfolio';

export function ProfileSidebar() {
  const { personal } = portfolioData;
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);

  const showAvatar = Boolean(personal.avatarUrl) && failedAvatarUrl !== personal.avatarUrl;
  const avatarLabel = personal.avatarAlt ?? `Portrait of ${personal.name}`;

  const socialLinks = [
    {
      label: 'Email',
      href: `mailto:${personal.links.email}`,
      title: personal.links.email,
      external: false,
      icon: <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />,
    },
    {
      label: 'GitHub',
      href: personal.links.github,
      title: 'GitHub profile',
      external: true,
      icon: <GitHubIcon className="h-4 w-4 shrink-0" />,
    },
    {
      label: 'LinkedIn',
      href: personal.links.linkedin,
      title: 'LinkedIn profile',
      external: true,
      icon: <LinkedInIcon className="h-4 w-4 shrink-0" />,
    },
    {
      label: 'Telegram',
      href: personal.links.telegram,
      title: 'Telegram',
      external: true,
      icon: <TelegramIcon className="h-4 w-4 shrink-0" />,
    },
  ];

  return (
    <aside
      aria-label="Academic profile"
      className="border-b border-border pb-8 lg:sticky lg:top-24 lg:self-start lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0"
    >
      {/* Avatar & Identity */}
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5 lg:flex-col lg:items-start lg:gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-border bg-bg-subtle sm:h-24 sm:w-24 lg:h-36 lg:w-36">
          {showAvatar ? (
            <img
              src={personal.avatarUrl}
              alt={avatarLabel}
              width={144}
              height={144}
              loading="eager"
              decoding="async"
              onError={() => setFailedAvatarUrl(personal.avatarUrl ?? null)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div
              role="img"
              aria-label={avatarLabel}
              className="flex h-full w-full items-center justify-center font-mono text-2xl font-semibold tracking-tight text-text-secondary select-none lg:text-3xl"
            >
              {personal.initials}
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-1">
          <p className="text-lg font-semibold tracking-tight text-text lg:text-xl">
            {personal.name}
          </p>
          <p className="text-sm leading-snug text-text-secondary">{personal.subtitle}</p>
        </div>
      </div>

      {/* Metadata & Social Links */}
      <div className="mt-6 border-t border-border pt-5">
        <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-text-secondary lg:flex-col lg:gap-y-2.5">
          <li className="inline-flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
            <span>{personal.location}</span>
          </li>
          <li className="inline-flex items-start gap-2.5">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
            <span className="leading-snug">{personal.affiliation}</span>
          </li>
        </ul>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-sm lg:flex-col lg:gap-y-2">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                title={link.title}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2.5 text-text-secondary transition-colors hover:text-accent"
              >
                {link.icon}
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
