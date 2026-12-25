"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

import { StreamingResponse } from "@/components/ui/streaming-response";

const ANSWER = `弹簧之所以自然，是因为它**带着速度**。中途被打断时，它会从当前位置接着走，而不是从头重放。

1. 精确的界面用 \`bounce: 0\`，比如菜单。
2. 想活泼一点，就加一点回弹。

这也是 [AI Prompt Box](/components/prompt-box) 发送按钮的做法。`;

export default function StreamingResponsePreview() {
  const [run, setRun] = useState(0);
  const [received, setReceived] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setReceived((count) => Math.min(ANSWER.length, count + 3));
    }, 35);

    return () => window.clearInterval(timer);
  }, [run]);

  const done = received >= ANSWER.length;

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <StreamingResponse
        text={ANSWER.slice(0, received)}
        status={done ? "done" : "streaming"}
        ink="#fc4c01"
        actions={false}
        className="text-sm"
      />

      <button
        type="button"
        onClick={() => {
          setReceived(0);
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
