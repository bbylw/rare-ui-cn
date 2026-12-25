"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

import { AiStatus, type AiStatusState } from "@/components/ui/ai-status";

const STEPS: { state: AiStatusState; detail?: string }[] = [
  { state: "thinking" },
  { state: "researching", detail: "rareui.com" },
  { state: "analyzing", detail: "正在读取注册表" },
  { state: "writing" },
  { state: "done", detail: "1.2s" },
];

export default function AiStatusPreview() {
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = STEPS.slice(1).map((_, index) =>
      window.setTimeout(() => setStep(index + 1), (index + 1) * 1600),
    );

    return () => timers.forEach(window.clearTimeout);
  }, [run]);

  const current = STEPS[step];

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-5">
      <div className="flex min-h-16 w-full items-center justify-center rounded-2xl border border-border bg-card/40 px-5 py-4">
        <AiStatus key={run} state={current.state} detail={current.detail} />
      </div>

      <button
        type="button"
        onClick={() => {
          setStep(0);
          setRun((count) => count + 1);
        }}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <RotateCcw className="size-3.5" aria-hidden />
        重新播放
      </button>
    </div>
  );
}
