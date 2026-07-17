"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

import type { FormKind } from "@/lib/forms/protection";

export type TurnstileFieldStatus =
  | "unconfigured"
  | "loading"
  | "ready"
  | "verified"
  | "expired"
  | "error";

interface TurnstileApi {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      action: FormKind;
      theme?: "auto" | "light" | "dark";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ): string;
  remove(widgetId: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function TurnstileField({
  action,
  onTokenChange,
  onStatusChange,
}: {
  action: FormKind;
  onTokenChange: (token: string) => void;
  onStatusChange?: (status: TurnstileFieldStatus) => void;
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const containerRef = useRef<HTMLDivElement>(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [status, setStatus] = useState<TurnstileFieldStatus>(
    siteKey ? "loading" : "unconfigured",
  );

  const updateStatus = useCallback((nextStatus: TurnstileFieldStatus) => {
    setStatus(nextStatus);
    onStatusChange?.(nextStatus);
  }, [onStatusChange]);

  useEffect(() => {
    if (
      !siteKey ||
      !scriptReady ||
      !containerRef.current ||
      !window.turnstile
    ) {
      return;
    }

    updateStatus("ready");
    const widgetId = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action,
      theme: "auto",
      callback: (token) => {
        onTokenChange(token);
        updateStatus("verified");
      },
      "expired-callback": () => {
        onTokenChange("");
        updateStatus("expired");
      },
      "error-callback": () => {
        onTokenChange("");
        updateStatus("error");
      },
    });

    return () => window.turnstile?.remove(widgetId);
  }, [action, onTokenChange, scriptReady, siteKey, updateStatus]);

  if (!siteKey) {
    return (
      <p className="text-muted-foreground text-sm" role="status">
        {process.env.NODE_ENV === "production"
          ? "Spam protection is not configured for this deployment. Submission is unavailable until setup is complete."
          : "Spam protection uses the documented local-development fallback."}
      </p>
    );
  }

  return (
    <div className="space-y-2 overflow-hidden">
      <Script
        id="cloudflare-turnstile"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />
      <div
        ref={containerRef}
        className="min-h-[65px] max-w-full overflow-hidden"
        aria-label="Spam protection check"
      />
      <p className="text-muted-foreground text-xs">
        {status === "verified"
          ? "Security check complete. You can ask Lumi now."
          : status === "expired"
            ? "Security check expired. Please wait a moment and try again."
            : status === "error"
              ? "Security check could not load. Refresh the page or try again."
              : "Preparing a quick security check before Lumi replies."}
      </p>
    </div>
  );
}
