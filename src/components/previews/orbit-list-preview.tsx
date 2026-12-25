"use client";

import { OrbitList, type OrbitListItem } from "@/components/ui/orbit-list";

const CITIES: OrbitListItem[] = [
  { label: "奥克兰", meta: "13:41" },
  { label: "悉尼", meta: "11:41" },
  { label: "东京", meta: "09:41" },
  { label: "上海", meta: "08:41" },
  { label: "柏林", meta: "01:41" },
  { label: "伦敦", meta: "00:41" },
  { label: "纽约", meta: "19:41" },
  { label: "旧金山", meta: "16:41" },
];

export default function OrbitListPreview() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <OrbitList
        items={CITIES}
        aria-label="世界时钟"
        itemHeight={24}
        radius={900}
        shift={24}
        accent="#fc4c01"
        className="h-[320px] w-full text-base"
      />
      <p className="text-xs text-muted-foreground">
        滚动、拖动或用方向键都可以自己转，指针停下时高亮一项。
      </p>
    </div>
  );
}
