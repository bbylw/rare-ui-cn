"use client";

import { useRef } from "react";

import RailToc, { type RailTocItem } from "@/components/ui/rail-toc";

const ITEMS: RailTocItem[] = [
  { id: "preview-rail-install", label: "安装" },
  { id: "preview-rail-require", label: "前置条件", depth: 1 },
  { id: "preview-rail-usage", label: "用法" },
  { id: "preview-rail-props", label: "属性", depth: 1 },
  { id: "preview-rail-deep", label: "进阶用法", depth: 2 },
  { id: "preview-rail-faq", label: "常见问题" },
];

export default function RailTocPreview() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="flex w-full max-w-lg items-start gap-6">
      <div
        ref={ref}
        className="h-[320px] flex-1 overflow-y-auto rounded-3xl border border-border bg-card/40 p-6"
      >
        {ITEMS.map((item) => (
          <section key={item.id} id={item.id} className="mb-12">
            <h4 className="text-sm font-medium text-foreground">{item.label}</h4>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              这一段用来占据滚动空间，右侧的纸飞机随着滚动在这条轨道上飞行，经过的章节会被点亮。
            </p>
          </section>
        ))}
      </div>

      <aside className="hidden shrink-0 pt-2 sm:block">
        <RailToc items={ITEMS} containerRef={ref} title="本页目录" />
      </aside>
    </div>
  );
}
