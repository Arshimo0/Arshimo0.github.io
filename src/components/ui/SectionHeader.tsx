interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
        <span className="tabular-nums">{index}</span>
        <span className="mx-2 text-text-muted" aria-hidden="true">
          /
        </span>
        {label}
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">{title}</h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-text-secondary">{description}</p>
      )}
    </div>
  );
}
