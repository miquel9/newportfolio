"use client";

import { Command } from "lucide-react";
import { useUI } from "@/components/providers/UIProvider";

export function CommandHint({ hint }: { hint: string }) {
  const { setPaletteOpen } = useUI();
  return (
    <button
      type="button"
      onClick={() => setPaletteOpen(true)}
      className="hidden items-center gap-2 font-mono text-xs text-fg-3 transition-colors hover:text-fg-2 sm:flex"
    >
      <kbd className="flex items-center gap-0.5 rounded-md border border-line bg-surface-2 px-1.5 py-1 text-[11px] text-fg-2 shadow-[0_2px_0_var(--line)]">
        <Command className="size-3" aria-hidden />K
      </kbd>
      {hint}
    </button>
  );
}
