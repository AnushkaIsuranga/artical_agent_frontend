import { AppShell } from "@/components/dashboard/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MaterialIcon } from "@/components/ui/material-icon";

const days = Array.from({ length: 35 }, (_, i) => i + 1);

export default function SchedulerPage() {
  return (
    <AppShell activePath="/scheduler" searchPlaceholder="Search events or scheduled posts...">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-4xl font-extrabold">Content Scheduler</h1>
          <p className="mt-2 text-on-surface-variant">Calendar-driven orchestration for every channel.</p>
        </div>
        <Button>
          <MaterialIcon name="add_circle" /> Schedule New
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
        <Card className="overflow-hidden bg-surface-container-low">
          <div className="grid grid-cols-7 border-b border-outline-variant/10 text-center text-[11px] font-bold uppercase tracking-[0.12em] text-on-surface-variant">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div key={day} className="py-3">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {days.map((day) => (
              <div key={day} className="min-h-[112px] border-r border-t border-outline-variant/10 p-2 last:border-r-0">
                <span className="text-xs text-on-surface-variant">{day <= 31 ? day : day - 31}</span>
                {day === 12 ? (
                  <div className="mt-2 rounded-lg bg-surface-container-high p-2 ghost-border">
                    <MaterialIcon name="photo_camera" className="text-sm text-primary" />
                    <p className="mt-1 text-[10px]">Product Launch Teaser</p>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="bg-surface-container-low p-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-on-surface-variant">October Pulse</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-surface-container-high p-3">
                <p className="text-[10px] text-on-surface-variant">Scheduled</p>
                <p className="font-headline text-xl font-bold">24</p>
              </div>
              <div className="rounded-xl bg-surface-container-high p-3">
                <p className="text-[10px] text-on-surface-variant">Drafts</p>
                <p className="font-headline text-xl font-bold">12</p>
              </div>
            </div>
          </Card>

          <Card className="bg-surface-container-low p-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-on-surface-variant">Upcoming Feed</h3>
            <div className="mt-4 space-y-3">
              {["Weekly AI Wrap-up", "Generated Promo", "Podcast Snippet #4"].map((title) => (
                <div key={title} className="rounded-xl bg-surface-container-high p-3">
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-1 text-[11px] text-on-surface-variant">Today • 5:00 PM</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
