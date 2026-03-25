import Link from "next/link";
import { appNav } from "@/components/dashboard/navigation";
import { MaterialIcon } from "@/components/ui/material-icon";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activePath: string;
}

export function Sidebar({ activePath }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-50 hidden h-screen w-64 flex-col border-r border-outline-variant/20 bg-surface px-4 py-6 shadow-ambient lg:flex">
      <div className="mb-10 px-2">
        <p className="text-xl font-headline font-extrabold text-gradient">SocialPulse AI</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">The Digital Curator</p>
      </div>
      <nav className="space-y-1">
        {appNav.map((item) => {
          const active = activePath === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-all",
                active
                  ? "bg-surface-container-high text-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
              )}
            >
              <MaterialIcon name={item.icon} filled={active} className="text-lg" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl bg-surface-container-high p-4 ghost-border">
        <p className="text-xs text-on-surface-variant">Unlock advanced AI curator tools</p>
        <button className="mt-3 w-full rounded-lg pulse-gradient px-3 py-2 text-sm font-bold text-on-primary-fixed">Upgrade to Pro</button>
      </div>
    </aside>
  );
}
