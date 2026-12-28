import type { ReactNode } from 'react';

type BadgeVariant = 'neutral' | 'accent';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'border-border bg-bg-subtle text-text-secondary',
  accent: 'border-accent-border bg-accent-subtle text-accent',
};

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
