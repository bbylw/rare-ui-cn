export type RareCategory =
  | "ai"
  | "visual"
  | "navigation"
  | "control"
  | "data"
  | "layout";

export type RareProp = {
  name: string;
  type: string;
  fallback?: string;
  description: string;
};

export type RareComponent = {
  /** Registry item name — also the install path segment. */
  slug: string;
  /** Exported component name. */
  name: string;
  /** Chinese display title. */
  title: string;
  /** Chinese description. */
  description: string;
  category: RareCategory;
  /** Runtime packages the registry entry installs. */
  dependencies: string[];
  /** Short capability tags shown as chips. */
  tags: string[];
  usage: string;
  props: RareProp[];
};

export const CATEGORIES: Record<
  RareCategory,
  { label: string; blurb: string }
> = {
  ai: {
    label: "AI 交互",
    blurb: "语音光球、流式回复、模型切换与搜索引用，AI 产品的关键交互都在这一组。",
  },
  visual: {
    label: "视觉与动效",
    blurb: "重力场、3D 文件夹与金属卡面，开箱就有质感的视觉组件。",
  },
  navigation: {
    label: "导航",
    blurb: "带物理反馈的导航与阅读进度，选中状态自己会说话。",
  },
  control: {
    label: "交互控件",
    blurb: "把常见的表单与操作控件，做成 iOS 级别的动效细节。",
  },
  data: {
    label: "数据展示",
    blurb: "让数字、热力图与续费日历动起来，数据不再是一堆静态文本。",
  },
  layout: {
    label: "布局与内容",
    blurb: "抽屉、代码块与问答流，结构性内容同样由一条强调色驱动。",
  },
};

export const COMPONENTS: RareComponent[] = [
  /* ───────────────────────── AI 交互 ───────────────────────── */
  {
    slug: "fluid-orb",
    name: "FluidOrb",
    title: "流体光球",
    description:
      "一个 WebGL 光球，内部有缓慢漂移的流体着色。支持 size 与 color，跟随系统的减少动效设置。",
    category: "ai",
    dependencies: [],
    tags: ["WebGL", "Canvas", "零依赖"],
    usage: `import FluidOrb from "@/components/ui/fluid-orb"

export function Demo() {
  return <FluidOrb size={280} color="#F75001" />
}`,
    props: [
      { name: "color", type: "string", fallback: '"#1A73F2"', description: "流体基色，任意 hex；中间与底部色带由它推导。" },
      { name: "size", type: "number", fallback: "240", description: "光球直径（px）。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "matrix-orb",
    name: "MatrixOrb",
    title: "点阵光球",
    description:
      "一个由点阵构成的光球，可以在 idle、listening、thinking 三个状态之间动画切换，常用于语音助手入口。",
    category: "ai",
    dependencies: [],
    tags: ["Canvas", "状态机", "语音助手"],
    usage: `"use client"

import { useState } from "react"
import MatrixOrb, { type MatrixOrbState } from "@/components/ui/matrix-orb"

export function Demo() {
  const [state, setState] = useState<MatrixOrbState>("idle")

  return (
    <MatrixOrb
      state={state}
      onClick={() => setState(state === "idle" ? "listening" : "idle")}
      className="cursor-pointer"
    />
  )
}`,
    props: [
      { name: "state", type: '"idle" | "listening" | "thinking"', fallback: '"idle"', description: "当前状态，切换时自动过渡。" },
      { name: "level", type: "number", description: "0–1 的强度，通常绑定音量；省略时使用内置包络。" },
      { name: "size", type: "number", fallback: "240", description: "光球直径（px）。" },
      { name: "color", type: "string", fallback: '"#F75001"', description: "点阵颜色，任意 CSS 颜色。" },
      { name: "dots", type: "number", fallback: "11", description: "点阵密度。" },
      { name: "labels", type: "Partial<Record<MatrixOrbState, string>>", description: "自定义状态文案。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "glow-orb",
    name: "GlowOrb",
    title: "辉光光球",
    description:
      "白色语音球体，边缘带一层温暖的颗粒辉光，会在待机、聆听、思考、说话四种状态之间平滑过渡。",
    category: "ai",
    dependencies: [],
    tags: ["语音", "辉光", "状态过渡"],
    usage: `"use client"

import { useState } from "react"
import { GlowOrb, type GlowOrbState } from "@/components/ui/glow-orb"

export function Demo() {
  const [state, setState] = useState<GlowOrbState>("idle")

  return (
    <GlowOrb
      state={state}
      onClick={() => setState(state === "idle" ? "listening" : "idle")}
      className="cursor-pointer"
    />
  )
}`,
    props: [
      { name: "state", type: '"idle" | "listening" | "thinking" | "speaking"', fallback: '"idle"', description: "播放哪一段动画。" },
      { name: "level", type: "number", description: "聆听或说话时辉光外扩的强度，0–1，可绑定麦克风音量。" },
      { name: "size", type: "number", fallback: "200", description: "白色球体直径（px），辉光会溢出到球体之外。" },
      { name: "colors", type: "string[]", fallback: '["#ff9a2e", "#ffe83d", "#ff5fb4"]', description: "辉光配色，每个颜色对应一团缓慢漂移的光。" },
      { name: "rim", type: "string", fallback: '"#ff5a0a"', description: "贴着球体边缘的那圈细环颜色。" },
      { name: "labels", type: "Partial<Record<GlowOrbState, string>>", description: "每个状态播报给屏幕阅读器的文案。" },
      { name: "children", type: "ReactNode", description: "居中放在球体上的内容，例如图标。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "grid-reveal",
    name: "GridReveal",
    title: "网格揭示",
    description:
      "给 AI 图片生成用的加载态：网格会随着进度分裂，图片就绪后无缝变成真实画面。",
    category: "ai",
    dependencies: ["motion"],
    tags: ["加载态", "AI 图片", "进度驱动"],
    usage: `"use client"

import { useState } from "react"
import GridReveal from "@/components/ui/grid-reveal"

export function Demo() {
  const [src, setSrc] = useState<string | null>(null)

  async function generate() {
    setSrc(null)                // null 就是等待中，网格只在没有图时运行
    setSrc(await createImage()) // 赋值后网格解析成图片
  }

  return (
    <div className="w-64">
      <GridReveal src={src} alt="生成的画面" caption="正在生成图片" />
      <button onClick={generate}>生成</button>
    </div>
  )
}`,
    props: [
      { name: "src", type: "string | null", description: "要揭示的图片；生成期间保持 null。" },
      { name: "alt", type: "string", description: "图片替代文本，省略时对辅助技术隐藏。" },
      { name: "progress", type: "number", description: "0–1 的生成进度，驱动网格分裂。" },
      { name: "aspect", type: "number", fallback: "1", description: "宽高比，例如 16 / 9。" },
      { name: "caption", type: "string", description: "左下角的磨砂状态标签文案。" },
      { name: "estimatedDuration", type: "number", fallback: "6000", description: "预估耗时（ms），没有 progress 时用来控制节奏。" },
      { name: "onRevealComplete", type: "() => void", description: "揭示完成回调。" },
      { name: "onError", type: "() => void", description: "图片加载失败回调。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "ai-status",
    name: "AiStatus",
    title: "AI 状态行",
    description:
      "一行内联状态，用来表示 AI 正在思考、检索、分析、写作还是已经完成，每种状态都有自己的图标与动效。",
    category: "ai",
    dependencies: ["motion", "react-use-measure"],
    tags: ["状态机", "内联", "可扩展"],
    usage: `"use client"

import { AiStatus, AiStatusIcon } from "@/components/ui/ai-status"

export function Status({ step }: { step: string }) {
  return (
    <AiStatus
      state={step}
      detail="12 个来源"
      states={{
        // 复用内置图标的自定义状态
        browsing: { label: "浏览中", icon: <AiStatusIcon state="researching" /> },
        // 覆盖内置状态的文案
        done: { label: (time) => (time ? \`用时 \${time}\` : "已完成"), active: false },
      }}
    />
  )
}`,
    props: [
      { name: "state", type: '"thinking" | "researching" | "analyzing" | "writing" | "done" | "error" | string', fallback: '"thinking"', description: "内置状态，或 states 里的任意 key。" },
      { name: "states", type: "Record<string, { label?; icon?; active? }>", description: "追加自定义状态，或覆盖内置状态的文案与图标。" },
      { name: "label", type: "string", description: "直接替换当前状态的文案。" },
      { name: "icon", type: "ReactNode", description: "直接替换当前状态的图标。" },
      { name: "detail", type: "string", description: "跟在文案后面的浅色补充，例如「12 个来源」。" },
      { name: "favicon", type: "string | ReactNode", description: "detail 前面的小图标，可以是图片地址或元素。" },
      { name: "timer", type: "boolean", fallback: "true", description: "是否显示已用秒数。" },
      { name: "elapsed", type: "number", description: "用外部传入的秒数替代内置计时。" },
      { name: "shimmer", type: "boolean", description: "强制开启或关闭文案扫光。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "prompt-box",
    name: "PromptBox",
    title: "AI 输入框",
    description:
      "一个聊天输入框：按住发送键的时间决定思考强度，从 Quick 一路升到 Think deeply。",
    category: "ai",
    dependencies: ["motion"],
    tags: ["按住蓄力", "多档思考", "流式状态"],
    usage: `"use client"

import { useState } from "react"
import { PromptBox, type PromptBoxStatus } from "@/components/ui/prompt-box"

export function Chat() {
  const [status, setStatus] = useState<PromptBoxStatus>("idle")

  return (
    <PromptBox
      status={status}
      placeholder={["问点什么", "把周末的行程排一下"]}
      onSubmit={async (prompt, effort) => {
        setStatus("streaming")
        // effort.id 是 "quick"、"think" 或 "deep"
        await sendToModel(prompt, effort.id)
        setStatus("idle")
      }}
      onStop={() => setStatus("idle")}
    />
  )
}`,
    props: [
      { name: "onSubmit", type: "(prompt: string, effort: PromptEffort) => void", description: "发送时回调，带上去掉首尾空白的文本与蓄力档位。" },
      { name: "efforts", type: "PromptEffort[]", fallback: "Quick / Think / Think deeply", description: "按住时依次升档的档位，每档 650ms；只传一档即关闭蓄力。" },
      { name: "status", type: '"idle" | "streaming"', fallback: '"idle"', description: "streaming 时发送键变成停止键。" },
      { name: "onStop", type: "() => void", description: "流式中按下停止键的回调。" },
      { name: "placeholder", type: "string | string[]", description: "占位文案；传数组时每 3.2 秒轮换一次。" },
      { name: "hint", type: "ReactNode", fallback: '"Hold to think harder"', description: "发送键旁的提示，传 null 可隐藏。" },
      { name: "actions", type: "ReactNode", description: "底部左侧的操作按钮，例如附件或联网搜索。" },
      { name: "value", type: "string", description: "受控文本。" },
      { name: "defaultValue", type: "string", fallback: '""', description: "非受控初始文本。" },
      { name: "onValueChange", type: "(value: string) => void", description: "每次编辑回调，发送后会给一次空字符串。" },
      { name: "disabled", type: "boolean", fallback: "false", description: "禁用输入与发送。" },
      { name: "inputRef", type: "Ref<HTMLTextAreaElement>", description: "指向 textarea 的 ref，方便发送后重新聚焦。" },
      { name: "inputProps", type: "TextareaHTMLAttributes", description: "透传给 textarea 的原生属性。" },
      { name: "className", type: "string", description: "额外的外层样式，默认宽度 560px。" },
    ],
  },
  {
    slug: "streaming-response",
    name: "StreamingResponse",
    title: "流式回复",
    description:
      "逐词浮现的 AI 回复：支持 markdown、柔和光标与回复操作条，断流后也能停住。",
    category: "ai",
    dependencies: ["motion", "lucide-react"],
    tags: ["流式", "markdown", "反馈操作"],
    usage: `"use client"

import { StreamingResponse } from "@/components/ui/streaming-response"

export function Reply({ text, done, onRetry }: { text: string; done: boolean; onRetry: () => void }) {
  return (
    <StreamingResponse
      // 随 token 增长的字符串，例如 useChat 的 message.content
      text={text}
      status={done ? "done" : "streaming"}
      onRetry={onRetry}
      onFeedback={(rating) => console.log(rating)}
    />
  )
}`,
    props: [
      { name: "text", type: "string", description: "目前收到的全部文本，支持 markdown。" },
      { name: "status", type: '"streaming" | "done" | "stopped"', fallback: '"done"', description: "streaming 持续揭示，done 收尾，stopped 冻结在当前内容。" },
      { name: "speed", type: "number", fallback: "8", description: "追平后的平均词速；落后时会自动加快。" },
      { name: "ink", type: "string", description: "新词落位前的暂留色，也是游标颜色；不传则保持单色。" },
      { name: "actions", type: "boolean", fallback: "true", description: "结束后是否显示复制与评价按钮。" },
      { name: "onRetry", type: "() => void", description: "传入后显示重试按钮。" },
      { name: "onFeedback", type: "(feedback: \"up\" | \"down\" | null) => void", description: "点赞或点踩时回调，再次点击会回传 null。" },
      { name: "defaultFeedback", type: '"up" | "down" | null', fallback: "null", description: "首屏就展示的评价状态。" },
      { name: "onCopy", type: "(text: string) => void", description: "复制时回调；停止后只复制已经显示的部分。" },
      { name: "className", type: "string", description: "额外的外层样式，字体与颜色继承父级。" },
    ],
  },
  {
    slug: "model-picker",
    name: "ModelPicker",
    title: "模型选择器",
    description:
      "AI 输入框旁的模型切换器：从自己的胶囊展开成一张可搜索的列表，当前模型停在原位。",
    category: "ai",
    dependencies: ["motion", "lucide-react"],
    tags: ["可搜索", "分组", "形变展开"],
    usage: `"use client"

import { useState } from "react"
import { ModelPicker, type PickerModel } from "@/components/ui/model-picker"

const models: PickerModel[] = [
  { id: "opus", name: "Claude Opus 5.5", provider: "Anthropic", description: "最强推理", speed: 2, intelligence: 5 },
  { id: "sonnet", name: "Claude Sonnet 5.5", provider: "Anthropic", description: "又快又稳", speed: 4, intelligence: 4 },
]

export function Toolbar() {
  const [model, setModel] = useState("opus")
  return <ModelPicker models={models} value={model} onChange={setModel} />
}`,
    props: [
      { name: "models", type: "PickerModel[]", description: "按顺序列出的模型，每项包含 id、name，以及可选的 provider、icon、description、speed、intelligence。" },
      { name: "value", type: "string", description: "受控的当前模型 id。" },
      { name: "defaultValue", type: "string", description: "非受控初始模型，默认取第一项。" },
      { name: "onChange", type: "(id: string) => void", description: "切换模型时回调。" },
      { name: "searchable", type: "boolean", fallback: "true", description: "是否在列表顶部显示搜索框。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "web-search",
    name: "WebSearch",
    title: "联网搜索结果",
    description:
      "把 AI 回答背后的来源做成一整组界面：搜索胶囊、来源卡片、流式回答与行内引用。",
    category: "ai",
    dependencies: ["motion"],
    tags: ["来源卡片", "行内引用", "流式回答"],
    usage: `"use client"

import {
  WebSearch,
  WebSearchAnswer,
  WebSearchCitation,
} from "@/components/ui/web-search"

const sources = [
  {
    id: "mdn",
    title: "prefers-reduced-motion",
    url: "https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion",
    snippet: "读取用户是否要求减少动效。",
  },
]

export function Answer() {
  return (
    <div>
      <WebSearch sources={sources} />
      <WebSearchAnswer>
        用户要求减少动效时就关掉动画{" "}
        <WebSearchCitation source={sources[0]} />。
      </WebSearchAnswer>
    </div>
  )
}`,
    props: [
      { name: "sources", type: "WebSource[]", description: "搜索结果，每项包含 id、title、url，以及可选的 snippet、favicon。" },
      { name: "status", type: '"searching" | "done"', fallback: '"done"', description: "searching 时文案扫光，并为尚未返回的结果留出空位。" },
      { name: "query", type: "string", description: "搜索中显示在文案里的查询词。" },
      { name: "label", type: "string", description: "替换默认文案。" },
      { name: "progress", type: "number", description: "0–1 的搜索进度，画成地球外圈的环。" },
      { name: "linked", type: "boolean", fallback: "true", description: "卡片与引用是否在新标签页打开来源。" },
      { name: "open", type: "boolean", description: "受控的来源卡片展开状态。" },
      { name: "defaultOpen", type: "boolean", fallback: "true", description: "首次渲染是否展开来源卡片。" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "来源卡片展开状态变化回调。" },
      { name: "play", type: "boolean", fallback: "true", description: "仅 WebSearchAnswer：是否开始打字。" },
      { name: "speed", type: "number", fallback: "80", description: "仅 WebSearchAnswer：平均字符速度。" },
      { name: "onComplete", type: "() => void", description: "仅 WebSearchAnswer：最后一个字符落定后回调。" },
      { name: "source", type: "WebSource", description: "仅 WebSearchCitation：引用的来源。" },
      { name: "index", type: "number", description: "仅 WebSearchCitation：显示在站点名后的编号。" },
      { name: "className", type: "string", description: "额外的外层样式，默认宽度 560px。" },
    ],
  },

  /* ───────────────────────── 视觉与动效 ───────────────────────── */
  {
    slug: "gravity-letters",
    name: "GravityLetters",
    title: "重力字母",
    description:
      "一个可玩的引力场：字母、数字、emoji，或者任何你传入的组件都会真实下落并堆叠起来。",
    category: "visual",
    dependencies: [],
    tags: ["物理", "拖拽", "可玩"],
    usage: `import GravityLetters from "@/components/ui/gravity-letters"

export function Demo() {
  return (
    <GravityLetters
      type="both"
      size={30}
      maxGlyphs={90}
      color="#fc4c01"
      className="h-[420px] rounded-3xl border"
    />
  )
}`,
    props: [
      { name: "type", type: '"letters" | "numbers" | "both"', fallback: '"letters"', description: "内置字形池；设置了 items 后会被忽略。" },
      { name: "items", type: "ReactNode[]", description: "自定义掉落内容，会覆盖 type。" },
      { name: "gravity", type: "number", fallback: "800", description: "重力加速度（px/s²）。" },
      { name: "size", type: "number", fallback: "28", description: "单个字形基准字号。" },
      { name: "color", type: "string", fallback: '"currentColor"', description: "字形颜色。" },
      { name: "maxGlyphs", type: "number", fallback: "Infinity", description: "场上最大字形数量，超出后最早的字形淡出。" },
      { name: "deviceTilt", type: "boolean", fallback: "true", description: "移动端倾斜设备时让字形往低处滑。" },
      { name: "className", type: "string", description: "额外的外层样式，通常用来给定高度。" },
    ],
  },
  {
    slug: "folder-component",
    name: "FolderComponent",
    title: "文件夹组件",
    description:
      "一个会呼吸的文件夹：悬停时里面的卡片扇形散开，点击时带 3D 倾斜的封盖抬起。支持颜色与尺寸。",
    category: "visual",
    dependencies: ["motion"],
    tags: ["3D 倾斜", "Motion", "悬停"],
    usage: `import { Folder } from "@/components/ui/folder-component"

export function Demo() {
  return <Folder color="blue" size="md" />
}`,
    props: [
      { name: "color", type: '"black" | "white" | "blue"', fallback: '"black"', description: "文件夹主题，会同时改变填充、描边与内阴影。" },
      { name: "size", type: '"sm" | "md" | "lg"', fallback: '"md"', description: "整体尺寸，分别对应 0.65×、1×、1.35×。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "scratch-card",
    name: "ScratchCard",
    title: "刮刮卡",
    description:
      "带颗粒金属质感的刮刮卡：用指尖或光标擦掉涂层就能露出兑换码，擦够比例后剩下的涂层淡出。",
    category: "visual",
    dependencies: ["lucide-react"],
    tags: ["Canvas", "金属质感", "自动完成"],
    usage: `import ScratchCard from "@/components/ui/scratch-card"

export function Demo() {
  return (
    <ScratchCard brand="Acme" color="#b98f35" copyValue="RARE-2026">
      RARE-2026
    </ScratchCard>
  )
}`,
    props: [
      { name: "children", type: "ReactNode", description: "涂层下的内容，也就是要揭晓的码。" },
      { name: "brand", type: "ReactNode", description: "印在左上角的品牌标识，以白色呈现。" },
      { name: "label", type: "ReactNode", fallback: '"Scratch to reveal your code"', description: "涂层上方的一行小字。" },
      { name: "revealedLabel", type: "ReactNode", fallback: '"Your code"', description: "揭晓后替换 label 的文案。" },
      { name: "copyValue", type: "string", description: "点击时写入剪贴板的内容；不传则关闭复制。" },
      { name: "color", type: "string", fallback: '"#0f8f5b"', description: "金属基色，纹路、高光与边缘都会跟着走。" },
      { name: "brushSize", type: "number", fallback: "24", description: "一次刮痕的宽度（px）。" },
      { name: "threshold", type: "number", fallback: "0.6", description: "涂层被擦掉多少比例后自动揭晓，0–1。" },
      { name: "revealed", type: "boolean", description: "受控的揭晓状态；置回 false 可以重来一次。" },
      { name: "defaultRevealed", type: "boolean", fallback: "false", description: "非受控时是否一开始就揭晓。" },
      { name: "onReveal", type: "() => void", description: "用户擦够比例时回调一次。" },
      { name: "disabled", type: "boolean", fallback: "false", description: "禁止刮擦并降低卡面亮度。" },
      { name: "className", type: "string", description: "额外的外层样式，默认宽度 320px。" },
    ],
  },

  /* ───────────────────────── 导航 ───────────────────────── */
  {
    slug: "scroll-progress",
    name: "ScrollProgress",
    title: "滚动进度",
    description:
      "跟随阅读位置的进度胶囊。点击后会展开成 squircle 菜单，直接跳到任意章节。",
    category: "navigation",
    dependencies: ["motion"],
    tags: ["阅读进度", "squircle", "Motion"],
    usage: `"use client"

import { useRef } from "react"
import ScrollProgress from "@/components/ui/scroll-progress"

const sections = [
  { id: "intro", label: "介绍" },
  { id: "install", label: "安装" },
  { id: "props", label: "属性" },
]

export function Demo() {
  const scrollRef = useRef<HTMLElement>(null)

  return (
    <main ref={scrollRef} className="relative h-full overflow-auto">
      <ScrollProgress containerRef={scrollRef} sections={sections} />
      <section id="intro">{/* ... */}</section>
      <section id="install">{/* ... */}</section>
      <section id="props">{/* ... */}</section>
    </main>
  )
}`,
    props: [
      { name: "sections", type: "Array<{ id: string; label: string }>", fallback: "[]", description: "可跳转的章节列表，id 必须对应内容里的元素 id。" },
      { name: "containerRef", type: "React.RefObject<HTMLElement | null>", description: "滚动容器；默认跟随页面。" },
      { name: "offset", type: "number", fallback: "120", description: "判定章节激活的顶部偏移量（px）。" },
      { name: "className", type: "string", description: "额外的外层样式，可用来重新定位胶囊。" },
    ],
  },
  {
    slug: "rail-toc",
    name: "RailToc",
    title: "纸飞机目录",
    description:
      "一条带纸飞机的目录轨道：纸飞机飞到当前章节的位置，经过的段落依次点亮。",
    category: "navigation",
    dependencies: ["motion"],
    tags: ["目录", "纸飞机", "轨道动画"],
    usage: `"use client"

import { useRef } from "react"
import RailToc, { type RailTocItem } from "@/components/ui/rail-toc"

const items: RailTocItem[] = [
  { id: "install", label: "安装" },
  { id: "require", label: "前置条件", depth: 1 },
  { id: "usage", label: "用法" },
]

export function Docs() {
  const scrollRef = useRef<HTMLElement>(null)

  return (
    <main ref={scrollRef} className="flex h-full gap-12 overflow-auto">
      <article>
        <h2 id="install">安装</h2>
        <h3 id="require">前置条件</h3>
        <h2 id="usage">用法</h2>
      </article>
      <aside className="sticky top-4 h-max">
        <RailToc items={items} containerRef={scrollRef} />
      </aside>
    </main>
  )
}`,
    props: [
      { name: "items", type: "{ id: string; label: string; depth?: number }[]", description: "按文档顺序排列的标题，id 必须对应内容里的元素 id。" },
      { name: "containerRef", type: "React.RefObject<HTMLElement | null>", description: "滚动容器；默认跟随页面。" },
      { name: "offset", type: "number", fallback: "96", description: "判定标题到达的顶部偏移量，点击跳转也停在这条线上。" },
      { name: "indent", type: "number", fallback: "14", description: "每级 depth 的水平缩进（px）。" },
      { name: "title", type: "string", fallback: '"On this page"', description: "列表上方的小标题，同时作为导航的可访问名称。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "gooey-nav",
    name: "GooeyNav",
    title: "粘性导航",
    description:
      "选中的那一项会从整条导航里「分离」出来，中间由一条收窄的粘性颈部连接。",
    category: "navigation",
    dependencies: ["motion"],
    tags: ["粘性形变", "SVG 路径", "Motion"],
    usage: `"use client"

import { GooeyNav } from "@/components/ui/gooey-nav"

export function Demo() {
  // 带 href 时会自动跟随当前路由，不需要传 value
  return (
    <GooeyNav
      items={[
        { label: "首页", href: "/" },
        { label: "组件", href: "/components" },
        { label: "文档", href: "/docs" },
      ]}
    />
  )
}`,
    props: [
      { name: "items", type: "(string | { label; href?; icon? })[]", description: "导航项；字符串渲染成按钮，带 href 的渲染成链接。" },
      { name: "value", type: "number", description: "受控选中项。" },
      { name: "defaultValue", type: "number", fallback: "0", description: "非受控默认选中项。" },
      { name: "onChange", type: "(index: number) => void", description: "选中变化回调。" },
      { name: "size", type: '"xs" | "sm" | "md" | "lg"', fallback: '"md"', description: "整体尺寸，同时决定分离间距与圆角。" },
      { name: "activeColor", type: "string", fallback: '"#FC4C01"', description: "选中项填充色。" },
      { name: "activeLabelColor", type: "string", fallback: '"#ffffff"', description: "选中项文字颜色。" },
      { name: "separation", type: "number", description: "选中项两侧让开的间距，默认随 size 变化。" },
      { name: "radius", type: "number", description: "圆角半径，默认随 size 变化。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "bounce-sidebar",
    name: "BounceSidebar",
    title: "弹跳侧栏",
    description: "纵向导航列表，激活指示器带弹簧回弹。支持分组标题与链接项。",
    category: "navigation",
    dependencies: ["motion"],
    tags: ["弹簧动画", "分组", "Motion"],
    usage: `import { BounceSidebar } from "@/components/ui/bounce-sidebar"

const items = [
  { label: "总览", heading: true },
  { label: "首页", href: "/" },
  { label: "关于", href: "/about" },
]

export function Demo() {
  return <BounceSidebar items={items} dotColor="#FC4C01" />
}`,
    props: [
      { name: "items", type: "(string | { label; href? } | { label; heading: true })[]", description: "列表项，heading 为不可选中的分组标题。" },
      { name: "value", type: "number", description: "受控选中索引。" },
      { name: "defaultValue", type: "number", fallback: "0", description: "非受控默认索引。" },
      { name: "onChange", type: "(index: number) => void", description: "选中变化回调。" },
      { name: "dotColor", type: "string", fallback: '"#FC4C01"', description: "指示点颜色。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "hook-sidebar",
    name: "HookSidebar",
    title: "钩子侧栏",
    description: "虚线轨道式的纵向导航，激活项会被一段钩形导轨标记出来。",
    category: "navigation",
    dependencies: ["motion"],
    tags: ["虚线轨道", "钩形导轨", "Motion"],
    usage: `import { HookSidebar } from "@/components/ui/hook-sidebar"

const display = [
  { label: "文件夹", href: "/folder" },
  { label: "代码块", href: "/code-block" },
]

export function Demo() {
  return <HookSidebar label="本章目录" items={display} />
}`,
    props: [
      { name: "items", type: "(string | { label; href? })[]", description: "导航项；带 href 时轨道会跟随当前路由。" },
      { name: "label", type: "string", description: "轨道上方的小标题，同时作为导航的可访问名称。" },
      { name: "value", type: "number", description: "受控选中索引。" },
      { name: "defaultValue", type: "number", fallback: "0", description: "非受控默认索引。" },
      { name: "onChange", type: "(index: number) => void", description: "选中变化回调。" },
      { name: "color", type: "string", fallback: '"#FC4C01"', description: "激活导轨的强调色。" },
      { name: "dashed", type: "boolean", fallback: "true", description: "导轨与拐角是否使用虚线。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "proximity-sidebar",
    name: "ProximitySidebar",
    title: "邻近侧栏",
    description:
      "虚线式滚动侧栏：指针越靠近某一项，它的虚线就越长，形成远近景深。",
    category: "navigation",
    dependencies: ["motion"],
    tags: ["指针邻近", "景深", "阅读定位"],
    usage: `import ProximitySidebar, { type ProximitySection } from "@/components/ui/proximity-sidebar"

const sections = [
  { id: "intro", label: "介绍", level: 1 },
  { id: "setup", label: "准备", level: 2 },
  { id: "api", label: "接口", kind: "section" },
] satisfies ProximitySection[]

export function Demo() {
  return (
    <aside className="sticky top-20 h-[70vh]">
      <ProximitySidebar sections={sections} side="left" activeOffset={0.4} />
    </aside>
  )
}`,
    props: [
      { name: "sections", type: "{ id; label; kind?; level? }[]", description: "章节列表，kind 决定虚线权重，id 对应内容里的元素。" },
      { name: "side", type: '"left" | "right"', fallback: '"left"', description: "贴靠哪一侧。" },
      { name: "activeOffset", type: "number", fallback: "0.4", description: "判定激活章节的视口锚点比例（0 顶部，1 底部）。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },

  /* ───────────────────────── 交互控件 ───────────────────────── */
  {
    slug: "delete-button",
    name: "DeleteButton",
    title: "删除按钮",
    description: "在原地二次确认的删除按钮，不需要弹窗，也不会打断用户的心流。",
    category: "control",
    dependencies: ["motion"],
    tags: ["就地确认", "无弹窗", "Motion"],
    usage: `import { DeleteButton } from "@/components/ui/delete-button"

export function Demo() {
  return <DeleteButton onConfirm={() => remove(id)} />
}`,
    props: [
      { name: "onConfirm", type: "() => void", description: "点击确认时回调。" },
      { name: "onCancel", type: "() => void", description: "未删除就收起时回调，包括叉号、垃圾桶与 Esc。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "otp-input",
    name: "OtpInput",
    title: "验证码输入",
    description:
      "一次性验证码输入框：字符会滚动就位，光标从一个格子滑向下一个，并带成功 / 失败状态。",
    category: "control",
    dependencies: ["motion"],
    tags: ["滚动字符", "光标滑动", "状态反馈"],
    usage: `"use client"

import { useState } from "react"
import OtpInput, { type OtpStatus } from "@/components/ui/otp-input"

export function Demo() {
  const [status, setStatus] = useState<OtpStatus>("idle")

  return (
    <OtpInput
      length={6}
      size="md"
      status={status}
      onChange={() => setStatus("idle")}
      onComplete={(code) => setStatus(checkCode(code) ? "success" : "error")}
    />
  )
}`,
    props: [
      { name: "length", type: "number", fallback: "6", description: "验证码位数。" },
      { name: "size", type: '"sm" | "md" | "lg"', fallback: '"md"', description: "格子尺寸，对应 40 / 48 / 56px。" },
      { name: "value", type: "string", description: "受控值。" },
      { name: "defaultValue", type: "string", fallback: '""', description: "非受控初始值。" },
      { name: "onChange", type: "(value: string) => void", description: "值变化回调。" },
      { name: "onComplete", type: "(value: string) => void", description: "填满时的回调。" },
      { name: "type", type: '"numbers" | "letters" | "both"', fallback: '"numbers"', description: "允许的字符类型，粘贴时也会过滤。" },
      { name: "status", type: '"idle" | "success" | "error"', fallback: '"idle"', description: "校验状态：成功逐格描绿环，失败描红并抖动一次。" },
      { name: "mask", type: "boolean", fallback: "false", description: "以圆点遮蔽输入。" },
      { name: "disabled", type: "boolean", fallback: "false", description: "禁用输入。" },
      { name: "autoFocus", type: "boolean", fallback: "false", description: "挂载时聚焦第一个格子。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
      { name: "slotClassName", type: "string", description: "每个格子的额外样式。" },
    ],
  },
  {
    slug: "password-input",
    name: "PasswordInput",
    title: "密码输入框",
    description:
      "带眼睛开关的密码输入框，输入时下方会滑出一条四段式强度条，实时告诉你密码有多强。",
    category: "control",
    dependencies: ["motion"],
    tags: ["显示切换", "强度条", "表单控件"],
    usage: `"use client"

import { useState } from "react"
import PasswordInput from "@/components/ui/password-input"

export function Demo() {
  const [password, setPassword] = useState("")

  return (
    <PasswordInput
      name="password"
      autoComplete="new-password"
      placeholder="输入密码"
      value={password}
      onChange={setPassword}
    />
  )
}`,
    props: [
      { name: "value", type: "string", description: "受控值。" },
      { name: "defaultValue", type: "string", fallback: '""', description: "非受控初始值。" },
      { name: "onChange", type: "(value: string) => void", description: "值变化回调。" },
      { name: "defaultVisible", type: "boolean", fallback: "false", description: "初始是否显示明文。" },
      { name: "onVisibleChange", type: "(visible: boolean) => void", description: "显示状态切换回调。" },
      { name: "strength", type: "boolean", fallback: "true", description: "是否显示强度条，分为弱、一般、好、强四档。" },
      { name: "placeholder", type: "string", description: "空值时的占位文案。" },
      { name: "disabled", type: "boolean", fallback: "false", description: "禁用输入。" },
      { name: "className", type: "string", description: "外层包裹的额外样式。" },
      { name: "inputClassName", type: "string", description: "原生 input 的额外样式；其余 input 属性也会透传给它。" },
    ],
  },
  {
    slug: "duration-picker",
    name: "DurationPicker",
    title: "时长选择器",
    description:
      "用弹簧和形变（gooey）动画输入小时与分钟的选择器，squircle 圆角平滑过渡。",
    category: "control",
    dependencies: [
      "motion",
      "figma-squircle",
      "flubber",
      "react-use-measure",
      "@radix-ui/react-slot",
    ],
    tags: ["gooey", "squircle", "弹簧"],
    usage: `"use client"

import { useState } from "react"
import DurationPicker, { type DurationValue } from "@/components/ui/duration-picker"

export function Demo() {
  const [duration, setDuration] = useState<DurationValue>({ hours: 1, minutes: 30 })

  return (
    <DurationPicker
      value={duration}
      onChange={setDuration}                      // 输入过程中触发
      onConfirm={(d) => console.log("saved", d)}  // 点对勾时触发
    />
  )
}

// 也可以完全非受控：<DurationPicker onConfirm={(d) => console.log(d)} />`,
    props: [
      { name: "value", type: "{ hours: number; minutes: number }", description: "受控值。" },
      { name: "defaultValue", type: "DurationValue", fallback: "{ hours: 0, minutes: 0 }", description: "非受控初始值。" },
      { name: "onChange", type: "(value: DurationValue) => void", description: "每次输入回调，值为修正后的结果。" },
      { name: "onConfirm", type: "(value: DurationValue) => void", description: "点击确认时回调一次，通常在这里保存。" },
      { name: "onEditingChange", type: "(editing: boolean) => void", description: "进入或离开编辑态时回调。" },
      { name: "defaultEditing", type: "boolean", fallback: "false", description: "初始是否处于编辑态。" },
      { name: "maxHours", type: "number", fallback: "24", description: "小时上限，超出会修正并抖动。" },
      { name: "maxMinutes", type: "number", fallback: "60", description: "分钟上限，行为同上。" },
      { name: "hoursLabel", type: "string", fallback: '"Hr."', description: "小时单位文案。" },
      { name: "minutesLabel", type: "string", fallback: '"Min."', description: "分钟单位文案。" },
      { name: "disabled", type: "boolean", fallback: "false", description: "禁用交互。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "emoji-reaction",
    name: "EmojiReaction",
    title: "Emoji 反应",
    description:
      "tapback 风格的反应按钮：点开后弹出一排 Apple emoji，选中后会有复制体从按钮里飘出来。",
    category: "control",
    dependencies: [
      "motion",
      "react-apple-emojis",
      "lucide-react",
      "@radix-ui/react-slot",
    ],
    tags: ["Apple Emoji", "粒子飘散", "tapback"],
    usage: `import { EmojiReaction } from "@/components/ui/emoji-reaction"

export function Demo() {
  return <EmojiReaction onReact={(name) => console.log(name)} />
}

// 也可以挂在自己的元素上
// <EmojiReaction asChild>
//   <button className="rounded-2xl bg-card p-4">干得漂亮</button>
// </EmojiReaction>`,
    props: [
      { name: "emojis", type: "string[]", fallback: "5 个默认表情", description: "面板里的 Apple emoji 名称，按 Emojipedia 的连字符写法。" },
      { name: "emojiData", type: "EmojiData", description: "自定义的 emoji 名称到图片映射，默认只带 5 个表情。" },
      { name: "onReact", type: "(name: string) => void", description: "选择回调，长按时每次重复都会触发。" },
      { name: "size", type: '"sm" | "md" | "lg"', fallback: '"md"', description: "按钮、面板与飘散 emoji 的尺寸。" },
      { name: "align", type: '"left" | "center" | "right"', fallback: '"center"', description: "面板与触发元素的对齐边。" },
      { name: "asChild", type: "boolean", fallback: "false", description: "把触发能力交给子元素。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "notification-bell",
    name: "NotificationBell",
    title: "通知铃铛",
    description: "iOS 风格的通知铃铛，带未读数量角标或纯圆点两种形态。",
    category: "control",
    dependencies: ["motion", "@radix-ui/react-slot"],
    tags: ["iOS 风格", "角标", "asChild"],
    usage: `import { NotificationBell } from "@/components/ui/notification-bell"

export function Demo() {
  return <NotificationBell count={8} />
}

// 也可以包进自己的菜单触发器
// <DropdownMenuTrigger asChild>
//   <NotificationBell count={8} />
// </DropdownMenuTrigger>`,
    props: [
      { name: "count", type: "number", fallback: "0", description: "未读数量，0 时角标隐藏。" },
      { name: "max", type: "number", fallback: "99", description: "超过后显示 99+。" },
      { name: "variant", type: '"count" | "dot"', fallback: '"count"', description: "角标形态：数字或纯圆点。" },
      { name: "size", type: "number", fallback: "48", description: "按钮直径，铃铛与角标按比例缩放。" },
      { name: "color", type: '"red" | "orange" | "green" | "blue" | "violet"', fallback: '"red"', description: "角标配色，来自 Apple 系统色板。" },
      { name: "asChild", type: "boolean", fallback: "false", description: "把触发能力交给子元素。" },
      { name: "className", type: "string", description: "额外的外层样式；尺寸由 size 内联决定。" },
    ],
  },
  {
    slug: "step-player",
    name: "StepPlayer",
    title: "步骤播放器",
    description:
      "iOS 风格的分段进度轨道，带播放、暂停与重播控制。当前步骤会拉伸成一条正在填充的进度条。",
    category: "control",
    dependencies: ["motion", "flubber"],
    tags: ["分段进度", "播放控制", "flubber"],
    usage: `import { StepPlayer } from "@/components/ui/step-player"

export function Demo() {
  return <StepPlayer steps={5} duration={3000} />
}

// 用索引驱动自己的轮播
// <StepPlayer steps={slides.length} value={index} onValueChange={setIndex} loop />`,
    props: [
      { name: "steps", type: "number | { duration?; label? }[]", fallback: "4", description: "步骤数量，或带各自时长与文案的步骤定义。" },
      { name: "value", type: "number", description: "受控当前步骤。" },
      { name: "defaultValue", type: "number", fallback: "0", description: "非受控初始步骤。" },
      { name: "onValueChange", type: "(value: number) => void", description: "步骤前进、循环或被点击时回调。" },
      { name: "playing", type: "boolean", description: "受控播放状态。" },
      { name: "defaultPlaying", type: "boolean", fallback: "false", description: "非受控时是否挂载即播放。" },
      { name: "onPlayingChange", type: "(playing: boolean) => void", description: "播放状态回调。" },
      { name: "duration", type: "number", fallback: "4000", description: "每一步的时长（ms）。" },
      { name: "loop", type: "boolean", fallback: "false", description: "播完后是否回到第一步继续。" },
      { name: "onComplete", type: "() => void", description: "全部播完回调，循环时每轮都会触发。" },
      { name: "size", type: "number", fallback: "48", description: "轨道与按钮高度，其余尺寸按比例推导。" },
      { name: "showControl", type: "boolean", fallback: "true", description: "是否显示圆形播放按钮。" },
      { name: "controlPosition", type: '"left" | "right"', fallback: '"right"', description: "控制按钮位置。" },
      { name: "speeds", type: "number[]", fallback: "[1, 1.5, 2]", description: "点击时间标签时循环的倍速；只传一个则固定。" },
      { name: "onSpeedChange", type: "(speed: number) => void", description: "倍速变化回调。" },
      { name: "seekable", type: "boolean", fallback: "false", description: "是否允许点击步骤跳转。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "task-list",
    name: "TaskList",
    title: "任务清单",
    description: "勾选完成的任务会被划掉并自动移动到列表底部，支持受控与非受控两种用法。",
    category: "control",
    dependencies: ["motion"],
    tags: ["拖底排序", "划除动效", "受控"],
    usage: `"use client"

import { TaskList } from "@/components/ui/task-list"

export function Demo() {
  return (
    <TaskList
      defaultTasks={[
        { id: "ship", label: "往注册表里加一个新组件", done: true },
        { id: "preview", label: "给组件录一段预览" },
        { id: "star", label: "给 Rare UI 点个 star" },
      ]}
    />
  )
}`,
    props: [
      { name: "tasks", type: "Task[]", description: "受控任务列表，每项包含 id、label 与可选的 done。" },
      { name: "defaultTasks", type: "Task[]", fallback: "[]", description: "非受控初始任务。" },
      { name: "onTasksChange", type: "(tasks: Task[]) => void", description: "列表变化回调。" },
      { name: "size", type: '"sm" | "md" | "lg"', fallback: '"md"', description: "行高、字号与圆角一起缩放。" },
      { name: "accent", type: "string", fallback: '"#FF5F2E"', description: "勾选圆点与焦点环的强调色。" },
      { name: "onSettled", type: "() => void", description: "仅 TaskItem：勾选动画结束时回调。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "voice-note",
    name: "VoiceNote",
    title: "语音条",
    description:
      "带可拖动波形与播放控制的语音消息条，支持倍速切换，多条的播放会互相打断。",
    category: "control",
    dependencies: ["motion"],
    tags: ["波形拖动", "倍速", "播放互斥"],
    usage: `"use client"

import { VoiceNote } from "@/components/ui/voice-note"

export function Demo() {
  return <VoiceNote src="/audio/note.mp3" className="w-[340px]" />
}

// 还没有音频文件时，给一个时长即可按计时器播放
// <VoiceNote duration={53} accent="#2563EB" />

// 用 VoiceNoteGroup 包住多条，开始一条会自动停掉其他条
// <VoiceNoteGroup>
//   <VoiceNote src="/audio/first.mp3" />
//   <VoiceNote src="/audio/second.mp3" />
// </VoiceNoteGroup>`,
    props: [
      { name: "src", type: "string", description: "音频地址；省略时使用计时器模拟播放。" },
      { name: "duration", type: "number", fallback: "53", description: "时长（秒），真实文件会覆盖它。" },
      { name: "waveform", type: "number[]", description: "自定义波形振幅（0–1）。" },
      { name: "bars", type: "number", fallback: "40", description: "生成的波形柱数量。" },
      { name: "seed", type: "number", fallback: "7", description: "随机波形种子，保证前后端一致。" },
      { name: "playing", type: "boolean", description: "受控播放状态。" },
      { name: "defaultPlaying", type: "boolean", fallback: "false", description: "非受控时是否一开始就播放。" },
      { name: "onPlayingChange", type: "(playing: boolean) => void", description: "播放状态回调。" },
      { name: "onEnded", type: "() => void", description: "播放结束回调。" },
      { name: "accent", type: "string", fallback: '"#FC4C01"', description: "进度与内圈光晕的强调色。" },
      { name: "size", type: '"sm" | "md" | "lg"', fallback: '"md"', description: "整体尺寸。" },
      { name: "speeds", type: "number[]", fallback: "[1, 1.5, 2]", description: "可切换的倍速列表。" },
      { name: "onSpeedChange", type: "(speed: number) => void", description: "倍速变化回调。" },
      { name: "seekable", type: "boolean", fallback: "true", description: "波形是否可拖动，同时控制方向键跳转。" },
      { name: "className", type: "string", description: "额外的外层样式，宽度也在这里设置。" },
      { name: "children", type: "ReactNode", description: "仅 VoiceNoteGroup：包住的多条会互相打断。" },
    ],
  },
  {
    slug: "waitlist-envelope",
    name: "WaitlistEnvelope",
    title: "等候名单信封",
    description:
      "一个等候名单邮箱输入框，背后藏着一只信封：加入之后信封打开，滑出一张写着你邮箱的卡片。",
    category: "control",
    dependencies: ["motion"],
    tags: ["表单", "信封动效", "成功态"],
    usage: `import WaitlistEnvelope from "@/components/ui/waitlist-envelope"

export function Demo() {
  return (
    <WaitlistEnvelope
      onSubmit={async (email) => {
        const res = await fetch("/api/waitlist", {
          method: "POST",
          body: JSON.stringify({ email }),
        })
        // 抛出错误会让输入框变红并抖动
        if (!res.ok) throw new Error("failed")
      }}
    />
  )
}`,
    props: [
      { name: "onSubmit", type: "(email: string) => void | Promise<unknown>", description: "提交合法邮箱时回调，返回 Promise 会显示加载文案，reject 则变红抖动。" },
      { name: "placeholder", type: "string", fallback: '"Enter your email"', description: "空值时的占位文案，同时作为标签。" },
      { name: "buttonLabel", type: "string", fallback: '"Join waitlist"', description: "提交按钮文案。" },
      { name: "pendingLabel", type: "string", fallback: '"Joining…"', description: "等待 onSubmit 时的按钮文案。" },
      { name: "successTitle", type: "string", fallback: '"You joined the waitlist."', description: "卡片上邮箱下方的那行字。" },
      { name: "successDescription", type: "string", fallback: '"We will let you know when it is your turn."', description: "打开的信封下方的补充文案。" },
      { name: "className", type: "string", description: "额外的外层样式，默认高 320px、最宽 420px。" },
    ],
  },
  {
    slug: "theme-selector",
    name: "ThemeSelector",
    title: "主题选择器",
    description:
      "一排微缩界面预览，每个主题一个，用一圈描边标出当前选中的那个，支持键盘左右切换。",
    category: "control",
    dependencies: [],
    tags: ["主题切换", "微缩预览", "键盘可达"],
    usage: `"use client"

import ThemeSelector from "@/components/ui/theme-selector"

import { useEffect, useState } from "react"

export function Demo() {
  const [theme, setTheme] = useState<string | null>(null)

  useEffect(() => setTheme(localStorage.theme ?? "dark"), [])
  useEffect(() => {
    if (!theme) return
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.theme = theme
  }, [theme])

  return <ThemeSelector value={theme} onChange={setTheme} />
}`,
    props: [
      { name: "themes", type: "ThemeOption[]", fallback: "DEFAULT_THEMES", description: "要展示的主题，每项包含 value、label 与六色色板。" },
      { name: "value", type: "string | null", description: "受控选中值；服务端渲染时可以传 null 表示尚未确定。" },
      { name: "defaultValue", type: "string", description: "非受控初始主题，默认取第一项。" },
      { name: "onChange", type: "(value: string) => void", description: "切换主题时回调。" },
      { name: "labels", type: "boolean", fallback: "true", description: "是否在预览下方显示主题名。" },
      { name: "disabled", type: "boolean", fallback: "false", description: "禁止选择并降低亮度。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
      { name: "itemClassName", type: "string", description: "每个预览的额外样式，默认宽 160px、4:3。" },
    ],
  },
  {
    slug: "toast",
    name: "Toast",
    title: "通知提示",
    description:
      "基于 Sonner 的通知提示，每种状态都有自己入场动画的图标，Promise 通知会在原地从加载变成结果。",
    category: "control",
    dependencies: ["sonner", "motion", "figma-squircle"],
    tags: ["Sonner", "Promise", "操作按钮"],
    usage: `"use client"

import { Toaster, toast } from "@/components/ui/toast"

const save = () => fetch("/api/save", { method: "POST" })

// Toaster 只需要在根布局里挂一次
export function Demo() {
  return (
    <>
      <button
        onClick={() =>
          toast.promise(save(), {
            loading: "保存中",
            success: "已保存",
            error: "保存失败",
          })
        }
      >
        保存
      </button>
      <Toaster />
    </>
  )
}`,
    props: [
      { name: "toast(title, options)", type: "(title: ReactNode, options?: ToastOptions) => string | number", description: "弹出一条通知并返回 id；success / error / warning / info / loading 用法相同，只多一个状态图标。" },
      { name: "toast.promise", type: "(task, messages, options?) => Promise<T>", description: "任务未完成时显示 loading，结束后在同一位置切换成 success 或 error。" },
      { name: "description", type: "ReactNode", description: "标题下方的第二行浅色文案。" },
      { name: "action", type: "{ label: string; onClick: () => void }", description: "右侧的胶囊按钮，点击后执行并关闭通知。" },
      { name: "duration", type: "number", fallback: "4000", description: "自动关闭前的毫秒数。" },
      { name: "id", type: "string | number", description: "复用同一个 id 可以更新已有通知，而不是新增一条。" },
      { name: "dismissible", type: "boolean", fallback: "true", description: "是否显示关闭按钮并允许滑动关闭。" },
      { name: "position", type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"', fallback: '"bottom-right"', description: "Toaster 的位置，其余 Sonner 属性同样透传。" },
      { name: "gap", type: "number", fallback: "10", description: "Toaster 展开时通知之间的间距（px）。" },
    ],
  },

  /* ───────────────────────── 数据展示 ───────────────────────── */
  {
    slug: "animated-counter",
    name: "AnimatedCounter",
    title: "数字滚动",
    description:
      "像机械里程表一样的数字滚动，逐位进位，支持小数、千分位与前后缀。",
    category: "data",
    dependencies: ["motion"],
    tags: ["里程表", "逐位进位", "格式化"],
    usage: `"use client"

import { AnimatedCounter } from "@/components/ui/animated-counter"

export function Revenue({ total }: { total: number }) {
  return <AnimatedCounter value={total} className="text-6xl font-medium" />
}

// 金额：两位小数，货币符号不参与滚动
// <AnimatedCounter value={total} decimals={2} prefix={<span>¥</span>} />

// 固定宽度，让计时器翻位时不再跳动
// <AnimatedCounter value={seconds} padStart={4} separator="" />`,
    props: [
      { name: "value", type: "number", description: "目标数值，每次变化都会从当前显示的位置开始滚。" },
      { name: "decimals", type: "number", fallback: "0", description: "保留的小数位数。" },
      { name: "duration", type: "number", fallback: "0.6", description: "每位数字落定的时长（秒）。" },
      { name: "padStart", type: "number", fallback: "1", description: "最少显示的整数位数，不足补零。" },
      { name: "separator", type: "string", fallback: '","', description: "千分位分隔符，传空字符串表示不分组。" },
      { name: "decimalSeparator", type: "string", fallback: '"."', description: "小数点符号。" },
      { name: "grouping", type: '"western" | "indian"', fallback: '"western"', description: "分组规则：每三位，或末三位后两位一组。" },
      { name: "prefix", type: "ReactNode", description: "数字前缀，不参与滚动。" },
      { name: "suffix", type: "ReactNode", description: "数字后缀。" },
      { name: "className", type: "string", description: "额外的外层样式，字号与颜色都继承自父级。" },
    ],
  },
  {
    slug: "github-activity",
    name: "GitHubActivity",
    title: "贡献热力图",
    description:
      "贡献热力图加一张可展开的底部面板，用来给你的贡献最多的仓库排名。",
    category: "data",
    dependencies: ["motion"],
    tags: ["热力图", "仓库排行", "展开面板"],
    usage: `import GitHubActivity from "@/components/ui/github-activity"

export function Demo() {
  return <GitHubActivity username="swamimalode07" />
}

// 也可以把数据全部自己传进来
<GitHubActivity
  contributions={contributions}
  repos={[{ name: "Zero mail", count: 412 }]}
  accent={["#0e4429", "#006d32", "#26a641", "#39d353"]}
/>`,
    props: [
      { name: "username", type: "string", description: "GitHub 用户名；给了就会拉取真实数据。" },
      { name: "contributions", type: "Contribution[]", fallback: "[]", description: "直接传入贡献数据，跳过请求。" },
      { name: "repos", type: "RepoContribution[]", fallback: "[]", description: "面板里的仓库排行数据，按数量从高到低。" },
      { name: "year", type: "number", description: "标题里的年份，默认取最后一次贡献的年份。" },
      { name: "accent", type: "string | string[]", fallback: '"#39d353"', description: "热力色，可传渐变色阶。" },
      { name: "cellSize", type: "number", fallback: "11", description: "格子尺寸。" },
      { name: "months", type: "number", fallback: "12", description: "展示的月份数量。" },
      { name: "showMonths", type: "boolean", fallback: "false", description: "是否在网格上方显示月份标签。" },
      { name: "label", type: "string", fallback: '"Top contributions in:"', description: "面板标题。" },
      { name: "defaultOpen", type: "boolean", fallback: "false", description: "非受控时是否初始展开。" },
      { name: "open", type: "boolean", description: "受控展开状态。" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "展开状态回调。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
  {
    slug: "orbit-list",
    name: "OrbitList",
    title: "环形列表",
    description:
      "把列表绕在一只旋钮上：一次只转到一项，指针会把落定的那一项推到面前，并点亮它的刻度。",
    category: "data",
    dependencies: ["motion"],
    tags: ["旋钮", "指针", "自动轮转"],
    usage: `import { OrbitList } from "@/components/ui/orbit-list"

const cities = [
  { label: "奥克兰", meta: "13:41" },
  { label: "悉尼", meta: "11:41" },
  { label: "东京", meta: "09:41" },
  { label: "柏林", meta: "01:41" },
  { label: "纽约", meta: "19:41" },
]

export function Demo() {
  return <OrbitList items={cities} aria-label="世界时钟" className="h-[520px]" />
}`,
    props: [
      { name: "items", type: "(string | OrbitListItem)[]", description: "环上的条目，可以是字符串，或带 id 与 meta 的对象。" },
      { name: "value", type: "number", description: "指针处条目的索引，受控用法。" },
      { name: "defaultValue", type: "number", fallback: "0", description: "非受控初始索引。" },
      { name: "onValueChange", type: "(index: number) => void", description: "旋钮落定时回调。" },
      { name: "autoPlay", type: "boolean", fallback: "true", description: "是否按间隔自动转一格；减少动效时自动关闭。" },
      { name: "interval", type: "number", fallback: "2400", description: "自动轮转间隔（ms）。" },
      { name: "itemHeight", type: "number", fallback: "23", description: "条目在弧线上的间距（px），指针与刻度随之缩放。" },
      { name: "radius", type: "number", fallback: "490", description: "转轮半径（px），越小弯曲越明显。" },
      { name: "shift", type: "number", fallback: "48", description: "落定条目向前滑出的距离（px）。" },
      { name: "accent", type: "string", fallback: '"#fc4c01"', description: "指针、激活刻度与 meta 的颜色。" },
      { name: "sound", type: "boolean", fallback: "false", description: "经过指针时的轻响，首次交互后才会生效。" },
      { name: "className", type: "string", description: "额外的外层样式，默认高 440px。" },
    ],
  },
  {
    slug: "subscription-calendar",
    name: "SubscriptionCalendar",
    title: "续费日历",
    description:
      "把每个续费日标上服务图标与色点的月历，点开某一天会展开一张清单，列出当天所有续费项。",
    category: "data",
    dependencies: ["motion", "lucide-react"],
    tags: ["月历", "续费", "可取消"],
    usage: `import SubscriptionCalendar, {
  type Subscription,
} from "@/components/ui/subscription-calendar"

const subscriptions: Subscription[] = [
  { date: "2026-12-07", name: "Netflix", price: "¥56", color: "#e50914" },
  { date: "2026-12-15", name: "Spotify", price: "¥49", color: "#1ed760" },
]

export function Demo() {
  return (
    <SubscriptionCalendar
      subscriptions={subscriptions}
      summaryLabel="每月支出"
      summaryValue="¥105"
    />
  )
}`,
    props: [
      { name: "subscriptions", type: "Subscription[]", fallback: "[]", description: "续费项，每项包含 date、name，以及可选的 price、icon 与 color。" },
      { name: "month", type: "Date", description: "受控显示的月份。" },
      { name: "defaultMonth", type: "Date", description: "非受控初始月份，默认当月。" },
      { name: "onMonthChange", type: "(month: Date) => void", description: "翻页时回调新月份的第一天。" },
      { name: "expandOnClick", type: "boolean", fallback: "true", description: "点击某天是否展开当天的续费清单。" },
      { name: "selectable", type: "boolean", fallback: "false", description: "是否允许选中某一天并加圈。" },
      { name: "selected", type: "Date | null", description: "受控选中日期。" },
      { name: "defaultSelected", type: "Date | null", fallback: "null", description: "非受控初始选中日期。" },
      { name: "onSelect", type: "(date: Date, subscriptions: Subscription[]) => void", description: "选中某天时回调，带上当天的续费项。" },
      { name: "onDayClick", type: "(date: Date, subscriptions: Subscription[]) => void", description: "每次点击某天都会回调。" },
      { name: "onCancel", type: "(subscription, date) => void | Promise<unknown>", description: "传入后每行出现取消按钮，返回 Promise 会一直转圈到结束。" },
      { name: "summaryLabel", type: "ReactNode", description: "右上角的小字，例如「每月支出」。" },
      { name: "summaryValue", type: "ReactNode", description: "小字下方的加粗数值。" },
      { name: "showNavigation", type: "boolean", fallback: "true", description: "是否显示上、下月箭头。" },
      { name: "className", type: "string", description: "额外的外层样式，默认宽 324px。" },
    ],
  },

  /* ───────────────────────── 布局与内容 ───────────────────────── */
  {
    slug: "family-drawer",
    name: "FamilyDrawer",
    title: "家族抽屉",
    description:
      "底部抽屉，内部多个视图之间平滑地形变切换，灵感来自 Family 应用，基于 Vaul。",
    category: "layout",
    dependencies: ["motion", "vaul"],
    tags: ["Vaul", "视图形变", "高度自适应"],
    usage: `import FamilyDrawer from "@/components/ui/family-drawer"

export default function Page() {
  return <FamilyDrawer />
}`,
    props: [
      { name: "—", type: "无属性", description: "抽屉自带触发按钮与全部视图状态，直接挂载即可使用。" },
    ],
  },
  {
    slug: "code-block",
    name: "CodeBlock",
    title: "代码块",
    description:
      "干净的代码块，整套主题都由一条强调色推导而来。传代码和一个 hex，剩下的交给它。",
    category: "layout",
    dependencies: ["motion", "prism-react-renderer", "lucide-react"],
    tags: ["单色驱动主题", "语法高亮", "复制按钮"],
    usage: `import CodeBlock from "@/components/ui/code-block"

export function Demo() {
  return (
    <CodeBlock
      code={\`const greet = (name: string) => \\\`Hello, \\\${name}!\\\`\`}
      language="ts"
      accent="#F75001"
      filename="greet.ts"
    />
  )
}`,
    props: [
      { name: "code", type: "string", description: "要渲染的源码。" },
      { name: "language", type: "string", fallback: '"tsx"', description: "Prism 语言 id，同时显示在标题栏。" },
      { name: "accent", type: "string", fallback: '"#F75001"', description: "任意 hex，整套配色由它推导。" },
      { name: "mode", type: '"auto" | "dark" | "light"', fallback: '"auto"', description: "明暗模式，auto 跟随页面主题。" },
      { name: "filename", type: "string", description: "标题栏文件名，省略时显示语言 id。" },
      { name: "showFrame", type: "boolean", fallback: "true", description: "是否显示背景、边框、圆角与标题栏。" },
      { name: "showHeader", type: "boolean", fallback: "true", description: "是否显示标题栏。" },
      { name: "showLineNumbers", type: "boolean", fallback: "true", description: "是否显示行号。" },
      { name: "showCopyButton", type: "boolean", fallback: "true", description: "是否显示复制按钮。" },
      { name: "highlightLines", type: "number[]", description: "需要高亮的 1-based 行号。" },
      { name: "className", type: "string", description: "额外的外层样式，可用来控制宽度与最大高度。" },
    ],
  },
  {
    slug: "faq",
    name: "Faq",
    title: "问答流",
    description:
      "把常见问题做成聊天记录：每个回答都以一条回复气泡的形式送达，节奏与真实对话一致。",
    category: "layout",
    dependencies: ["motion"],
    tags: ["问答", "气泡", "键盘可达"],
    usage: `"use client"

import { Faq } from "@/components/ui/faq"

export function Demo() {
  return (
    <Faq
      items={[
        { id: "free", question: "免费吗？", answer: "个人与商业项目都可以用。" },
        { id: "install", question: "怎么安装？", answer: "用 shadcn CLI 添加即可。" },
      ]}
    />
  )
}`,
    props: [
      { name: "items", type: "FaqItem[]", description: "问题列表，每项包含 id、question 与 answer。" },
      { name: "value", type: "string | null", description: "受控的展开项 id。" },
      { name: "defaultValue", type: "string | null", fallback: "null", description: "首次渲染就展开的项。" },
      { name: "onValueChange", type: "(value: string | null) => void", description: "展开或收起时回调。" },
      { name: "accent", type: "string", fallback: '"#FC4C01"', description: "回答气泡的强调色。" },
      { name: "avatar", type: "ReactNode", fallback: "Rare UI 标志", description: "回答旁的圆形头像，传 null 可隐藏。" },
      { name: "className", type: "string", description: "额外的外层样式。" },
    ],
  },
];

export const COMPONENT_BY_SLUG = new Map(
  COMPONENTS.map((component) => [component.slug, component]),
);

export const CATEGORY_ORDER: RareCategory[] = [
  "ai",
  "visual",
  "navigation",
  "control",
  "data",
  "layout",
];

export function installCommand(slug: string) {
  return `npx shadcn@latest add swamimalode07/rare-ui/${slug}`;
}

export function componentsByCategory(category: RareCategory) {
  return COMPONENTS.filter((component) => component.category === category);
}
