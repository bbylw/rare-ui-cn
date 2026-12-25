"use client";

import SubscriptionCalendar, {
  type Subscription,
} from "@/components/ui/subscription-calendar";

const SUBSCRIPTIONS: Subscription[] = [
  { date: "2026-12-02", name: "Linear", price: "¥58", color: "#7b80ff" },
  { date: "2026-12-07", name: "Netflix", price: "¥56", color: "#e50914" },
  { date: "2026-12-12", name: "Notion", price: "¥72", color: "#9b9a97" },
  { date: "2026-12-15", name: "Spotify", price: "¥49", color: "#1ed760" },
  { date: "2026-12-15", name: "iCloud+", price: "¥21", color: "#3b82f6" },
  { date: "2026-12-24", name: "ChatGPT Plus", price: "¥148", color: "#10a37f" },
];

export default function SubscriptionCalendarPreview() {
  return (
    <div className="flex flex-col items-center gap-4">
      <SubscriptionCalendar
        subscriptions={SUBSCRIPTIONS}
        defaultMonth={new Date(2026, 11, 1)}
        summaryLabel="每月支出"
        summaryValue="¥404"
      />
      <p className="text-xs text-muted-foreground">
        点击任意一天，会展开当天所有续费项。
      </p>
    </div>
  );
}
