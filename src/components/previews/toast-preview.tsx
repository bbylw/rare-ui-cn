"use client";

import { Toaster, toast } from "@/components/ui/toast";

const BUTTON =
  "h-9 rounded-full border border-border px-4 text-xs text-muted-foreground transition-colors hover:text-foreground";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function ToastPreview() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex max-w-sm flex-wrap justify-center gap-2">
        <button
          type="button"
          className={BUTTON}
          onClick={() =>
            toast.success("已保存", { description: "你的资料已经是最新的。" })
          }
        >
          成功
        </button>
        <button
          type="button"
          className={BUTTON}
          onClick={() =>
            toast.error("上传失败", {
              description: "文件超过 10 MB。",
              action: { label: "重试", onClick: () => toast.success("已上传") },
            })
          }
        >
          错误
        </button>
        <button
          type="button"
          className={BUTTON}
          onClick={() =>
            toast.warning("空间快满了", {
              description: "已用掉 5 GB 中的 92%。",
            })
          }
        >
          警告
        </button>
        <button
          type="button"
          className={BUTTON}
          onClick={() =>
            toast.promise(wait(1600), {
              loading: "正在发布",
              success: "发布成功",
              error: "发布失败",
            })
          }
        >
          异步
        </button>
      </div>

      <p className="text-xs text-muted-foreground">
        通知会堆在右下角，悬停时可以展开并逐个关闭。
      </p>

      <Toaster position="bottom-right" />
    </div>
  );
}
