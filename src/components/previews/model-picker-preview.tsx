"use client";

import { useState } from "react";

import { ModelPicker, type PickerModel } from "@/components/ui/model-picker";

const MODELS: PickerModel[] = [
  {
    id: "opus",
    name: "Claude Opus 5.5",
    provider: "Anthropic",
    description: "最强推理，适合难题",
    speed: 2,
    intelligence: 5,
  },
  {
    id: "sonnet",
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    description: "日常工作的均衡选择",
    speed: 4,
    intelligence: 4,
  },
  {
    id: "haiku",
    name: "Claude Haiku 5.5",
    provider: "Anthropic",
    description: "最快，适合短问答",
    speed: 5,
    intelligence: 3,
  },
  {
    id: "gpt",
    name: "GPT-5",
    provider: "OpenAI",
    description: "通用旗舰模型",
    speed: 3,
    intelligence: 5,
  },
  {
    id: "gemini",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    description: "超长上下文文档",
    speed: 3,
    intelligence: 5,
  },
];

export default function ModelPickerPreview() {
  const [model, setModel] = useState("opus");

  return (
    <div className="flex flex-col items-center gap-5">
      <ModelPicker models={MODELS} value={model} onChange={setModel} />
      <p className="text-xs text-muted-foreground">
        当前模型 id：<span className="font-mono text-foreground">{model}</span>
      </p>
    </div>
  );
}
