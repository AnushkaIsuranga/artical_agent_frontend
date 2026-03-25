import { MaterialIcon } from "@/components/ui/material-icon";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricTileProps {
  label: string;
  value: string;
  icon: string;
  delta: string;
  tone?: "primary" | "secondary" | "tertiary";
}

export function MetricTile({ label, value, icon, delta, tone = "primary" }: MetricTileProps) {
  const toneClass = {
    primary: "text-primary bg-primary/10",
    secondary: "text-secondary bg-secondary/10",
    tertiary: "text-tertiary bg-tertiary/10"
  }[tone];

  return (
    <Card className="bg-surface-container-low p-6">
      <div className="mb-4 flex items-start justify-between">
        <div className={cn("rounded-lg p-2", toneClass)}>
          <MaterialIcon name={icon} />
        </div>
        <span className="text-xs font-bold text-on-surface-variant">{delta}</span>
      </div>
      <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{label}</p>
      <p className="mt-2 font-headline text-3xl font-bold">{value}</p>
    </Card>
  );
}
