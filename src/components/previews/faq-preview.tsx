"use client";

import { Faq, type FaqItem } from "@/components/ui/faq";

const ITEMS: FaqItem[] = [
  {
    id: "what",
    question: "Rare UI 是什么？",
    answer:
      "一组用 Tailwind CSS 和 Motion 写成的动效组件。安装后源码直接进入你的项目，之后怎么改都由你决定。",
  },
  {
    id: "free",
    question: "要付费吗？",
    answer: "不用。个人项目与商业项目都可以使用，赞助完全自愿。",
  },
  {
    id: "install",
    question: "怎么安装一个组件？",
    answer: "用 shadcn CLI 添加即可，源码会落在 components/ui 下，随时可以编辑。",
  },
  {
    id: "credit",
    question: "需要署名吗？",
    answer: "需要。用了组件的项目都要保留一条指向 rareui.com 的可见链接。",
  },
];

export default function FaqPreview() {
  return (
    <div className="w-full max-w-md">
      <Faq items={ITEMS} defaultValue="what" accent="#fc4c01" />
    </div>
  );
}
