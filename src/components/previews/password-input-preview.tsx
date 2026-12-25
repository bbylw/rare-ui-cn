"use client";

import PasswordInput from "@/components/ui/password-input";

export default function PasswordInputPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <PasswordInput placeholder="输入密码" autoComplete="new-password" />
      <p className="text-xs text-muted-foreground">
        点右侧的眼睛切换明文，输入时会显示四段式的强度条。
      </p>
    </div>
  );
}
