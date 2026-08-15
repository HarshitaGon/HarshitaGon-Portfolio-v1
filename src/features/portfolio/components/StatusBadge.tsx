type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <div className="inline-flex h-7 items-center rounded-sm border border-border bg-card px-2.5 font-mono text-[10px] text-muted-foreground shadow-[0_10px_40px_rgb(0_0_0/0.03)] dark:shadow-[0_12px_44px_rgb(0_0_0/0.22)]">
      <span>{status}</span>
    </div>
  );
}
