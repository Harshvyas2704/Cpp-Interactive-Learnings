interface ProgressBarProps {
  value: number;
  max: number;
  label: string;
}

export function ProgressBar({ value, max, label }: ProgressBarProps) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-2 w-full overflow-hidden rounded-full bg-surface"
    >
      <div className="h-full rounded-full bg-linear-to-r from-cyan-400 via-violet-500 to-fuchsia-500 transition-[width]" style={{ width: `${pct}%` }} />
    </div>
  );
}
