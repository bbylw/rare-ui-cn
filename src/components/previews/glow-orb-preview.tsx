"use client";

import { useState } from "react";

import { GlowOrb, type GlowOrbState } from "@/components/ui/glow-orb";

const STATES: { value: GlowOrbState; label: string }[] = [
  { value: "idle", label: "待机" },
  { value: "listening", label: "聆听" },
  { value: "thinking", label: "思考" },
  { value: "speaking", label: "说话" },
];

export default function GlowOrbPreview() {
  const [state, setState] = useState<GlowOrbState>("listening");

  return (
    <div className="flex flex-col items-center gap-8">
      <GlowOrb state={state} size={170} />

      <div className="flex flex-wrap justify-center gap-2">
        {STATES.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setState(option.value)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              state === option.value
                ? "border-[#fc4c01]/60 bg-[#fc4c01]/12 text-[#fc4c01]"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
