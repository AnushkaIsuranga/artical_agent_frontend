import { AppNavItem } from "@/components/dashboard/types";

export const appNav: AppNavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Trends", href: "/trends", icon: "trending_up" },
  { label: "AI Generator", href: "/generator", icon: "auto_awesome" },
  { label: "Scheduler", href: "/scheduler", icon: "calendar_month" },
  { label: "Analytics", href: "/analytics", icon: "insights" },
  { label: "Settings", href: "/settings", icon: "settings" }
];
