import { TopicCard } from "@/components/cards/topic-card";
import { AppShell } from "@/components/dashboard/app-shell";
import { Card } from "@/components/ui/card";
import { PulseMeter } from "@/components/charts/pulse-meter";

const topics = [
  {
    category: "Technology",
    title: "Sustainable AI Architecture",
    description: "The pivot towards carbon-neutral compute clusters and algorithmic efficiency in LLM training.",
    score: "88.4",
    tags: ["Green Computing", "Nvidia H200", "+4 more"]
  },
  {
    category: "Lifestyle",
    title: "Digital Nomad 2.0",
    description: "A shift from freelance hopping to long-term deep-work stays in emerging hubs.",
    score: "72.1",
    tags: ["Remote Work", "Workation"]
  },
  {
    category: "Economics",
    title: "Micropayment Economy",
    description: "Hyper-fractionalized content access enabled by layer-2 blockchain ecosystems.",
    score: "94.8",
    tags: ["Web3", "Substack"]
  },
  {
    category: "Design",
    title: "Neo-Brutalism in SaaS",
    description: "Designers moving toward high-contrast typography and assertive layout rhythms.",
    score: "65.3",
    tags: ["UI/UX", "Figma"]
  }
];

export default function TrendsPage() {
  return (
    <AppShell activePath="/trends" searchPlaceholder="Search trends, keywords, or topics...">
      <header className="mb-10">
        <h1 className="font-headline text-4xl font-extrabold">Trend Discovery</h1>
        <p className="mt-2 max-w-2xl text-on-surface-variant">Uncover shifting digital narratives across global platforms.</p>
      </header>

      <section className="grid grid-cols-12 gap-6">
        <div className="col-span-12 grid grid-cols-1 gap-6 lg:col-span-8 md:grid-cols-2">
          {topics.map((topic) => (
            <TopicCard key={topic.title} {...topic} />
          ))}
        </div>

        <Card className="col-span-12 bg-surface-container-low p-8 lg:col-span-4">
          <h3 className="font-headline text-lg font-bold">Momentum Orbit</h3>
          <div className="mt-6 grid h-48 grid-cols-7 items-end gap-2">
            {[20, 25, 45, 38, 65, 85, 100].map((h, i) => (
              <div key={i} className={i > 4 ? "rounded-t-sm bg-primary" : "rounded-t-sm bg-surface-variant"} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-6 space-y-3">
            <PulseMeter label="Velocity Score" value={84.2} />
            <PulseMeter label="Sentiment" value={92} />
          </div>
        </Card>
      </section>
    </AppShell>
  );
}
