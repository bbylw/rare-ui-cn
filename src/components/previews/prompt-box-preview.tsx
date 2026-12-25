"use client";

import { useState } from "react";

import { PromptBox, type PromptEffort } from "@/components/ui/prompt-box";

export default function PromptBoxPreview() {
  const [sent, setSent] = useState<{ prompt: string; effort: string } | null>(
    null,
  );

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <PromptBox
        className="w-full"
        placeholder={["问点什么", "把周末的行程排一下"]}
        onSubmit={(prompt, effort: PromptEffort) =>
          setSent({ prompt, effort: effort.label })
        }
      />

      <p className="min-h-5 text-center text-xs text-muted-foreground">
        {sent
          ? `已按「${sent.effort}」发出：${sent.prompt}`
          : "点一下直接发送，按住不放可以升级思考档位。"}
      </p>
    </div>
  );
}
