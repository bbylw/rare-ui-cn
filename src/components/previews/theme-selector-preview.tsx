"use client";

import { useState } from "react";

import ThemeSelector from "@/components/ui/theme-selector";

export default function ThemeSelectorPreview() {
  const [theme, setTheme] = useState("dark");

  return (
    <div className="flex flex-col items-center gap-5">
      <ThemeSelector value={theme} onChange={setTheme} />
      <p className="text-xs text-muted-foreground">
        当前选择：<span className="text-foreground">{theme}</span>
        ，方向上键与 Home / End 也能切换。
      </p>
    </div>
  );
}
