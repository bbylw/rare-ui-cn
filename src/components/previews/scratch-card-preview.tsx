"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

import ScratchCard from "@/components/ui/scratch-card";

export default function ScratchCardPreview() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="flex flex-col items-center gap-5">
      <ScratchCard
        brand="Rare UI"
        color="#0f8f5b"
        copyValue="RARE-2026"
        revealed={revealed}
        onReveal={() => setRevealed(true)}
      >
        RARE-2026
      </ScratchCard>

      <button
        type="button"
        onClick={() => setRevealed(false)}
        className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3.5 text-xs text-muted-foreground transition-opacity hover:text-foreground ${
          revealed ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <RotateCcw className="size-3.5" aria-hidden />
        再刮一次
      </button>
    </div>
  );
}
