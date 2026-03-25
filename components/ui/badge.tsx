import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider", {
  variants: {
    variant: {
      primary: "bg-primary/15 text-primary",
      secondary: "bg-secondary-container/40 text-on-secondary-container",
      tertiary: "bg-tertiary/15 text-tertiary",
      muted: "bg-surface-variant text-on-surface-variant"
    }
  },
  defaultVariants: {
    variant: "primary"
  }
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
