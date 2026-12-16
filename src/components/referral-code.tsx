"use client";

import { useState } from "react";

export function ReferralCode({ code }: { code: string }) {
  const [message, setMessage] = useState("");
  return (
    <div className="mt-2">
      <code className="select-all break-all">{code}</code>{" "}
      <button type="button" className="min-h-11 px-2 underline" onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setMessage("Copied");
        } catch {
          setMessage("Select code");
        }
      }}>Copy code</button>
      <span className="block min-h-6 text-sm" role="status">{message}</span>
    </div>
  );
}
