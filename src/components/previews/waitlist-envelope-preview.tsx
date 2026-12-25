"use client";

import WaitlistEnvelope from "@/components/ui/waitlist-envelope";

export default function WaitlistEnvelopePreview() {
  return (
    <div className="flex w-full flex-col items-center">
      <WaitlistEnvelope
        placeholder="输入邮箱"
        buttonLabel="加入等候名单"
        pendingLabel="正在加入…"
        successTitle="你已加入等候名单。"
        successDescription="轮到你会第一时间通知。"
        onSubmit={() => new Promise((resolve) => setTimeout(resolve, 900))}
      />
    </div>
  );
}
