import Image from "next/image";
import { AppShell } from "@/components/dashboard/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MaterialIcon } from "@/components/ui/material-icon";
import { Switch } from "@/components/ui/switch";

export default function GeneratorPage() {
  return (
    <AppShell activePath="/generator" searchPlaceholder="Search prompts, posts, or tags...">
      <header className="mb-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">Creative Studio</p>
        <h1 className="mt-2 font-headline text-4xl font-extrabold">AI Post Generator</h1>
        <p className="mt-3 max-w-2xl text-on-surface-variant">Transform your ideas into high-performing social content.</p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Card className="relative overflow-hidden bg-surface-container-low p-8 lg:col-span-5">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/5 blur-[100px]" />
          <div className="relative space-y-6">
            <div>
              <label className="mb-3 block text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant">Target Platform</label>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { icon: "brand_awareness", label: "Instagram", active: true },
                  { icon: "groups", label: "Facebook", active: false },
                  { icon: "work", label: "LinkedIn", active: false },
                  { icon: "chat", label: "Twitter", active: false }
                ].map(({ icon, label, active }) => (
                  <button
                    key={label}
                    className={`rounded-xl p-3 text-center text-[10px] font-bold ${
                      active ? "bg-surface-container-high text-primary ring-1 ring-primary/30" : "bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    <MaterialIcon name={String(icon)} className="mb-1 block text-xl" filled={Boolean(active)} />
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-on-surface-variant">What&apos;s the topic?</label>
              <Textarea placeholder="e.g. The future of AI in minimalist interior design..." rows={4} />
            </div>
            <Button size="lg" className="w-full">
              <MaterialIcon name="auto_awesome" />
              Generate Post
            </Button>
            <div className="flex items-center justify-between px-1 text-sm text-on-surface-variant">
              <span>Include AI generated image</span>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        <Card className="bg-surface-container p-0 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-outline-variant/10 px-6 py-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em]">Post Preview</p>
            <Button variant="ghost" size="sm">
              <MaterialIcon name="edit" /> Edit
            </Button>
          </div>
          <div className="p-6">
            <div className="relative mb-6 aspect-video overflow-hidden rounded-2xl bg-surface-container-lowest">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPXDqXOidcltfRXW4r_iDJLzdUncULfG8Qz11VUUfrcg6nRACfo34guwcap62n3LjJ9A0MN8vmk94S0Hnq4W02AwV9mmhXqd3J-XS9nfpJu8TJ-NgHUb6w7gTusSUrhybtFzvRyxRVIA1unX1C0wR_FuxRHg1TaK8rzhIVND8YOkeLXV6pHooT6whnj6L3rjXaaKmHOOkvgOY-bV0a-t8POmNnfoqhvsvLGyVb18EmZ-E17ywsU4UnOkeeJOA4jiov8Rc4oQykJWqp"
                alt="AI generated preview"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-sm leading-relaxed text-on-surface">
              The future of minimalism isn&apos;t just about less. It&apos;s about intentionality. As we blend AI-driven design with organic textures, the modern sanctuary is evolving.
            </p>
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-on-surface-variant">
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary" /> Viral Velocity: 88%
              </div>
              <Button variant="secondary">
                <MaterialIcon name="calendar_today" /> Schedule Post
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
