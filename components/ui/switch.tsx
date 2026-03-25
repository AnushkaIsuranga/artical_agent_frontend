"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface SwitchProps {
  defaultChecked?: boolean;
}

export function Switch({ defaultChecked = false }: SwitchProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={() => setChecked((prev) => !prev)}
      className={cn(
        "relative h-5 w-10 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-surface-variant"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform",
          checked ? "translate-x-[20px]" : "translate-x-[2px]"
        )}
      />
    </button>
  );
}
