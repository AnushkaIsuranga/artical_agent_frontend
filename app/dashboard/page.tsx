import { AppShell } from "@/components/dashboard/app-shell";
import { MetricTile } from "@/components/cards/metric-tile";
import { Card } from "@/components/ui/card";
import { MaterialIcon } from "@/components/ui/material-icon";
import { PulseMeter } from "@/components/charts/pulse-meter";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <AppShell activePath="/dashboard" searchPlaceholder="Search insights or tools...">
      <header className="mb-10">
        <h1 className="font-headline text-4xl font-extrabold">Executive Dashboard</h1>
        <p className="mt-2 text-on-surface-variant">Your curated digital performance overview.</p>
      </header>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricTile label="Total Reach" value="1.2M" icon="groups" delta="+12.4%" />
        <MetricTile label="Engagement Rate" value="4.82%" icon="favorite" delta="+5.2%" tone="secondary" />
        <MetricTile label="AI Generated Posts" value="248" icon="auto_awesome" delta="+86" tone="tertiary" />
        <MetricTile label="Growth" value="18.5%" icon="bolt" delta="-2.1%" />
      </section>

      <section className="mt-6 grid grid-cols-12 gap-6">
        <Card className="col-span-12 bg-surface-container p-8 lg:col-span-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="font-headline text-xl font-bold">Engagement Velocity</h2>
              <p className="text-sm text-on-surface-variant">Visualizing interaction trends over the last 30 days.</p>
            </div>
            <Button variant="secondary" size="sm">Last 30 Days</Button>
          </div>
          <div className="grid h-64 grid-cols-12 items-end gap-2">
            {[40, 55, 45, 70, 85, 60, 50, 75, 90, 40, 30, 55].map((h, i) => (
              <div key={i} className={`rounded-t-md ${i === 4 ? "bg-primary/45" : "bg-surface-variant/35"}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </Card>

        <Card className="col-span-12 bg-surface-container-low p-6 lg:col-span-4">
          <h3 className="font-headline text-lg font-bold">Market Pulse</h3>
          <div className="mt-6 space-y-5">
            <PulseMeter label="#SustainableComputing" value={94} />
            <PulseMeter label="#GenerativeArtUX" value={72} />
            <PulseMeter label="#DecentralizedWeb" value={45} />
          </div>
          <div className="mt-8 flex items-center gap-2 text-tertiary">
            <MaterialIcon name="trending_up" className="text-sm" />
            <p className="text-xs font-bold">Rising: Zero-Knowledge Marketing</p>
          </div>
        </Card>
      </section>
    </AppShell>
  );
}
