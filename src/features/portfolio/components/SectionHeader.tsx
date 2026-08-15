type SectionHeaderProps = {
  id: string;
  label: string;
};

export function SectionHeader({ id, label }: SectionHeaderProps) {
  return (
    <div className="grid grid-cols-[minmax(0,auto)_1fr] items-center gap-3 sm:gap-4">
      <h2
        id={id}
        className="inline-flex min-w-0 items-center gap-2 text-wrap font-serif text-lg leading-none text-foreground"
      >
        <span
          className="size-1.5 shrink-0 rounded-full bg-[var(--portfolio-green)]"
          aria-hidden="true"
        />
        {label}
      </h2>
      <div className="h-px bg-border" />
    </div>
  );
}
