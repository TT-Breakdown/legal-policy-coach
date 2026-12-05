"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";
import { email } from "./resources";

export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      clearTimeout(timer.current);
      setState("copied");
      timer.current = setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("failed");
    }
  }

  return <>
    <button className="button secondary" type="button" onClick={copyAddress}>
      <span key={state} className="button-content"><Icon name={state === "copied" ? "check" : "copy"}/>{state === "copied" ? "Copied!" : "Copy Email"}</span>
    </button>
    <span className={state === "failed" ? "copy-error" : "sr-only"} role="status">
      {state === "copied" && "Email address copied."}
      {state === "failed" && "Clipboard unavailable. Select and copy the email address above."}
    </span>
  </>;
}
