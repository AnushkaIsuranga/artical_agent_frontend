import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MaterialIcon } from "@/components/ui/material-icon";
import { Progress } from "@/components/ui/progress";

const niches = [
  { icon: "terminal", label: "Tech" },
  { icon: "account_balance_wallet", label: "Finance", active: true },
  { icon: "sports_basketball", label: "Sports" },
  { icon: "gavel", label: "Politics" },
  { icon: "movie", label: "Entertainment" }
];

export default function OnboardingPage() {
  return (
    <div className="relative min-h-screen bg-background px-6 pb-24 pt-20">
      <div className="light-leak-top pointer-events-none fixed -top-1/4 left-1/2 h-[500px] w-[900px] -translate-x-1/2" />
      <main className="mx-auto max-w-5xl">
        <header className="mb-16 text-center">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">Step 02 of 04</p>
          <h1 className="font-headline text-4xl font-extrabold md:text-5xl">Curate Your Identity</h1>
          <div className="mx-auto mt-8 max-w-md">
            <div className="mb-2 flex justify-between text-xs">
              <span className="text-on-surface-variant">Profile Setup Velocity</span>
              <span className="font-bold text-primary">50%</span>
            </div>
            <Progress value={50} />
          </div>
        </header>

        <div className="space-y-10">
          <Card className="bg-surface-container-low p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary">01. Connectivity</p>
                <h2 className="mt-2 font-headline text-2xl font-bold">Connect Facebook Page</h2>
                <p className="mt-2 max-w-xl text-sm text-on-surface-variant">Bridge your digital presence to our AI engine for seamless orchestration and real-time pulse analytics.</p>
              </div>
              <Button size="lg">
                <MaterialIcon name="social_leaderboard" filled />
                Link Workspace
              </Button>
            </div>
          </Card>

          <section>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary">02. Domain Expertise</p>
            <h2 className="mt-2 font-headline text-2xl font-bold">Select Your Primary Niche</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
              {niches.map((niche) => (
                <Card
                  key={niche.label}
                  className={`p-5 text-center transition-all ${
                    niche.active ? "bg-surface-container-high shadow-[0_0_20px_rgba(173,198,255,0.15)]" : "bg-surface-container hover:bg-surface-container-high"
                  }`}
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-variant">
                    <MaterialIcon name={niche.icon} className={niche.active ? "text-primary" : "text-on-surface-variant"} filled={niche.active} />
                  </div>
                  <p className={`text-sm font-semibold ${niche.active ? "text-primary" : "text-on-surface"}`}>{niche.label}</p>
                </Card>
              ))}
            </div>
          </section>

          <div className="flex items-center justify-between border-t border-outline-variant/15 pt-8">
            <Button variant="ghost">
              <MaterialIcon name="arrow_back" />
              Previous Step
            </Button>
            <div className="flex gap-3">
              <Button variant="secondary">Save Draft</Button>
              <Button>Initialize Engine</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
