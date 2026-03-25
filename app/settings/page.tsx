import { AppShell } from "@/components/dashboard/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MaterialIcon } from "@/components/ui/material-icon";

export default function SettingsPage() {
  return (
    <AppShell activePath="/settings" searchPlaceholder="Search settings...">
      <header className="mb-10">
        <h1 className="font-headline text-4xl font-extrabold">Workspace Settings</h1>
        <p className="mt-2 text-on-surface-variant">Manage account preferences, AI behaviors, and third-party connections.</p>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 space-y-6 lg:col-span-8">
          <Card className="bg-surface-container p-6">
            <h2 className="mb-4 flex items-center gap-2 font-headline text-xl font-bold">
              <MaterialIcon name="share" className="text-primary" /> Connected Platforms
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {["Facebook", "Instagram", "LinkedIn", "X (Twitter)"].map((platform) => (
                <div key={platform} className="rounded-2xl bg-surface-container-low p-4 ghost-border">
                  <p className="font-semibold">{platform}</p>
                  <p className="mt-1 text-xs text-on-surface-variant">Connected as socialpulse.workspace</p>
                  <Button variant="secondary" size="sm" className="mt-4">Manage</Button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-surface-container p-6">
            <h2 className="mb-4 flex items-center gap-2 font-headline text-xl font-bold">
              <MaterialIcon name="psychology" className="text-secondary" /> AI Intelligence Defaults
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input defaultValue="Creative & Energetic" />
              <Input defaultValue="85% Accuracy Focus" />
            </div>
          </Card>
        </div>

        <div className="col-span-12 space-y-6 lg:col-span-4">
          <Card className="bg-surface-container p-6 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-surface-container-high">
              <MaterialIcon name="person" className="text-3xl text-primary" />
            </div>
            <h3 className="font-headline text-lg font-bold">Alex Rivera</h3>
            <p className="text-xs text-on-surface-variant">Pro Plan • Individual Creator</p>
            <Button className="mt-4 w-full">Manage Subscription</Button>
          </Card>

          <Card className="bg-tertiary/10 p-6">
            <h3 className="mb-2 text-sm font-bold text-tertiary">Enhanced Security</h3>
            <p className="text-xs text-on-surface-variant">Two-factor authentication is currently disabled.</p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
