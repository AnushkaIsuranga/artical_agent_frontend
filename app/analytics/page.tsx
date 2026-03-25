import { AppShell } from "@/components/dashboard/app-shell";
import { MetricTile } from "@/components/cards/metric-tile";
import { Card } from "@/components/ui/card";
import { PulseMeter } from "@/components/charts/pulse-meter";

export default function AnalyticsPage() {
  return (
    <AppShell activePath="/analytics" searchPlaceholder="Search analytics data...">
      <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Real-time Performance</p>
          <h1 className="mt-2 font-headline text-4xl font-extrabold">Analytics Overlook</h1>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricTile label="Engagement Rate" value="4.82%" icon="favorite" delta="+12.4%" />
        <MetricTile label="Total Reach" value="1.2M" icon="visibility" delta="+8.1%" tone="secondary" />
        <MetricTile label="Best Posting Time" value="18:00" icon="schedule" delta="Optimal" tone="tertiary" />
        <MetricTile label="Audience Growth" value="+14.2k" icon="person_add" delta="-2.4%" />
      </section>

      <section className="mt-6 grid grid-cols-12 gap-6">
        <Card className="col-span-12 bg-surface-container p-8 lg:col-span-8">
          <h3 className="font-headline text-lg font-bold">Engagement & Reach Trends</h3>
          <div className="mt-8 grid h-64 grid-cols-8 items-end gap-2">
            {[32, 48, 40, 56, 64, 44, 36, 52].map((h, i) => (
              <div key={i} className="rounded-t-lg bg-primary/35" style={{ height: `${h}%` }} />
            ))}
          </div>
        </Card>
        <Card className="col-span-12 bg-surface-container p-8 lg:col-span-4">
          <h3 className="font-headline text-lg font-bold">Platform Share</h3>
          <div className="mt-6 space-y-4">
            <PulseMeter label="Instagram" value={42} />
            <PulseMeter label="TikTok" value={35} />
            <PulseMeter label="Twitter / X" value={15} />
            <PulseMeter label="LinkedIn" value={8} />
          </div>
        </Card>
      </section>
    </AppShell>
  );
}
