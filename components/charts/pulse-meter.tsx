import { cn } from "@/lib/utils";

interface PulseMeterProps {
  label: string;
  value: number;
  className?: string;
}

export function PulseMeter({ label, value, className }: PulseMeterProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">{label}</span>
        <span className="text-xs font-bold text-primary">{value.toFixed(1)}%</span>
      </div>
      <div className="pulse-meter-track">
        <div className="pulse-meter-fill" style={{ width: `${Math.max(0, Math.min(value, 100))}%` }} />
      </div>
    </div>
  );
}
