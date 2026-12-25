"use client";

import {
  WebSearch,
  WebSearchAnswer,
  WebSearchCitation,
  type WebSource,
} from "@/components/ui/web-search";

const SOURCES: WebSource[] = [
  {
    id: "motion",
    title: "Spring animations：基于物理的 React 动效",
    url: "https://motion.dev/docs/react-transitions",
    snippet: "弹簧模拟真实物理，被打断时会保留速度，自然收尾。",
    favicon: "https://www.google.com/s2/favicons?domain=motion.dev&sz=64",
  },
  {
    id: "mdn",
    title: "prefers-reduced-motion",
    url: "https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion",
    snippet: "读取系统设置，在用户要求减少动效时降级。",
    favicon:
      "https://www.google.com/s2/favicons?domain=developer.mozilla.org&sz=64",
  },
  {
    id: "react",
    title: "useEffect：与外部系统同步",
    url: "https://react.dev/reference/react/useEffect",
    snippet: "把组件与浏览器 API 这类外部系统连接起来的钩子。",
    favicon: "https://www.google.com/s2/favicons?domain=react.dev&sz=64",
  },
];

export default function WebSearchPreview() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <WebSearch sources={SOURCES} label="已搜索 3 个站点" />
      <WebSearchAnswer speed={160} className="text-sm">
        弹簧之所以比缓动曲线更自然，是因为它真的在模拟物理：被打断时会保留速度
        <WebSearchCitation source={SOURCES[0]} index={1} />，落点也由参数决定
        <WebSearchCitation source={SOURCES[1]} index={2} />。
      </WebSearchAnswer>
    </div>
  );
}
