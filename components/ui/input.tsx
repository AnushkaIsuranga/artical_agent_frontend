import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-xl bg-surface-container-lowest px-4 py-2 text-sm text-on-surface placeholder:text-outline-variant/60 outline-none ring-0 transition-all focus:ring-2 focus:ring-primary/20",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
