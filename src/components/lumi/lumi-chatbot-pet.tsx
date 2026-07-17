"use client";

import { Bot, MessageCircle, Send, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type FormEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { TurnstileField } from "@/components/forms/turnstile-field";
import type { TurnstileFieldStatus } from "@/components/forms/turnstile-field";
import { cn } from "@/lib/utils";

const DEFAULT_ASSET_PATH = "/assets/lottie/lumi-robot.json";
const LUMI_CLIENT_PUBLIC_ROUTES = [
  "/",
  "/product",
  "/use-cases",
  "/use-cases/clinics",
  "/use-cases/salons",
  "/use-cases/coaching-centers",
  "/use-cases/repair-shops",
  "/use-cases/real-estate",
  "/demo",
  "/beta",
  "/pricing",
  "/contact",
  "/architecture",
  "/security",
  "/data-handling",
  "/privacy",
  "/terms",
  "/status",
] as const;

function isDisableLottieEnabled() {
  return ["1", "true", "yes", "on"].includes(
    (process.env.NEXT_PUBLIC_DISABLE_LOTTIE ?? "").trim().toLowerCase(),
  );
}

type LumiChatbotPetProps = {
  assetPath?: string;
  className?: string;
  onPanelOpen?: () => void;
  renderPanel?: (context: { close: () => void }) => ReactNode;
};

type LumiPlayer = {
  addEventListener(
    eventType: "load" | "loadError" | "renderError",
    listener: () => void,
  ): void;
  destroy(): void;
};

const linkableTextPattern =
  /(https?:\/\/[^\s<>"']+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|\+\d[\d\s().-]{7,}\d|\/[A-Za-z][A-Za-z0-9/_-]*)/g;
const trailingLinkPunctuationPattern = /[),.;:!?]+$/;

function splitTrailingPunctuation(value: string) {
  const match = value.match(trailingLinkPunctuationPattern);
  if (!match) {
    return { linkText: value, trailingText: "" };
  }

  return {
    linkText: value.slice(0, -match[0].length),
    trailingText: match[0],
  };
}

function getLinkHref(value: string) {
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  if (value.startsWith("/")) {
    return value;
  }

  if (value.startsWith("+")) {
    return "tel:" + value.replace(/[^\d+]/g, "");
  }

  return "mailto:" + value;
}

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function LumiAnswerText({ children }: { children: string }) {
  const lines = children.split("\n");

  return (
    <>
      {lines.map((line, lineIndex) => {
        const nodes: ReactNode[] = [];
        let cursor = 0;

        for (const match of line.matchAll(linkableTextPattern)) {
          const rawMatch = match[0];
          const start = match.index ?? 0;
          if (start > cursor) {
            nodes.push(line.slice(cursor, start));
          }

          const { linkText, trailingText } = splitTrailingPunctuation(rawMatch);
          const href = getLinkHref(linkText);
          nodes.push(
            <a
              key={`${lineIndex}-${start}`}
              href={href}
              target={isExternalHref(href) ? "_blank" : undefined}
              rel={isExternalHref(href) ? "noreferrer" : undefined}
              className="font-medium break-words text-sky-600 underline underline-offset-2 hover:text-sky-700 dark:text-sky-300 dark:hover:text-sky-200"
            >
              {linkText}
            </a>,
          );
          if (trailingText) {
            nodes.push(trailingText);
          }
          cursor = start + rawMatch.length;
        }

        if (cursor < line.length) {
          nodes.push(line.slice(cursor));
        }

        return (
          <span key={lineIndex}>
            {nodes}
            {lineIndex < lines.length - 1 ? <br /> : null}
          </span>
        );
      })}
    </>
  );
}

function LumiPanelPlaceholder({ close }: { close: () => void }) {
  const pathname = usePathname();
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileStatus, setTurnstileStatus] =
    useState<TurnstileFieldStatus>("loading");
  const [turnstileRefreshKey, setTurnstileRefreshKey] = useState(0);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const onTurnstileToken = useCallback(
    (token: string) => setTurnstileToken(token),
    [],
  );

  const pageContext = LUMI_CLIENT_PUBLIC_ROUTES.includes(
    pathname as (typeof LUMI_CLIENT_PUBLIC_ROUTES)[number],
  )
    ? pathname
    : undefined;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;
    if (!turnstileToken) {
      setError(
        turnstileStatus === "error"
          ? "Lumi needs the security check to load before replying. Please refresh the page and try again."
          : "One moment please. Lumi is finishing the security check before replying.",
      );
      return;
    }
    setIsSending(true);
    setError("");
    setAnswer("");
    try {
      const response = await fetch("/api/lumi/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          message: trimmedMessage,
          turnstileToken,
          pageContext,
        }),
      });
      const text = await response.text();
      if (!response.ok) {
        const payload = JSON.parse(text) as { message?: string };
        setError(payload.message || "Lumi is temporarily unavailable.");
        return;
      }
      const match = text.match(/^event: complete\ndata: (.+)$/m);
      const payload = match ? JSON.parse(match[1]) : null;
      if (!payload?.answer) throw new Error("Invalid Lumi response");
      setAnswer(payload.answer);
    } catch {
      setError(
        "Lumi is temporarily unavailable. Please use the contact page for now.",
      );
    } finally {
      setIsSending(false);
      setTurnstileToken("");
      setTurnstileStatus("loading");
      setTurnstileRefreshKey((current) => current + 1);
    }
  };

  const isSecurityCheckPending =
    turnstileStatus === "loading" || turnstileStatus === "ready";

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-foreground text-lg font-semibold">
          Hi, I&apos;m Lumi.
        </p>
        <p className="text-muted-foreground text-sm leading-6">
          Ask about WebMayestro&apos;s product, use cases, demo, pricing,
          security, or the right next step for your business.
        </p>
      </div>
      <form onSubmit={submit} className="space-y-3">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={1200}
          placeholder="Ask about WebMayestro..."
          className="border-border bg-card text-foreground min-h-20 w-full resize-none rounded-lg border p-3 text-sm focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
          aria-label="Ask Lumi a question"
        />
        <TurnstileField
          key={turnstileRefreshKey}
          action="lumi-chat"
          onTokenChange={onTurnstileToken}
          onStatusChange={setTurnstileStatus}
        />
        <button
          type="submit"
          disabled={isSending || !message.trim() || isSecurityCheckPending}
          className="disabled:bg-muted disabled:text-muted-foreground inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-3 py-2.5 text-sm font-medium text-white hover:bg-sky-700"
        >
          <Send className="size-4" aria-hidden="true" />
          {isSending
            ? "Lumi is thinking..."
            : isSecurityCheckPending
              ? "Preparing Lumi..."
              : "Ask Lumi"}
        </button>
        {error ? (
          <p role="status" className="text-destructive text-sm">
            {error}
          </p>
        ) : null}
        {answer ? (
          <p className="border-border bg-card text-foreground rounded-lg border p-3 text-sm leading-6">
            <LumiAnswerText>{answer}</LumiAnswerText>
          </p>
        ) : null}
      </form>
      <div className="grid gap-2">
        <Link
          href="/product"
          onClick={close}
          className="border-border bg-card text-foreground hover:bg-muted rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
        >
          Explore the product
        </Link>
        <Link
          href="/demo"
          onClick={close}
          className="border-border bg-card text-foreground hover:bg-muted rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
        >
          View the demo
        </Link>
        <Link
          href="/contact"
          onClick={close}
          className="border-border bg-card text-foreground hover:bg-muted rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
        >
          Contact WebMayestro
        </Link>
      </div>
    </div>
  );
}

export function LumiChatbotPet({
  assetPath = DEFAULT_ASSET_PATH,
  className,
  onPanelOpen,
  renderPanel,
}: LumiChatbotPetProps) {
  const disableLottie = isDisableLottieEnabled();
  const [isOpen, setIsOpen] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isAnimationReady, setIsAnimationReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const panelTitleId = useId();

  useEffect(() => {
    if (!window.matchMedia) {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      setIsReducedMotion(motionQuery.matches);
    };

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    return () => {
      motionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    if (isReducedMotion || !canvasRef.current || disableLottie) {
      return;
    }

    let cancelled = false;
    let player: LumiPlayer | undefined;

    void import("@lottiefiles/dotlottie-web")
      .then(({ DotLottie }) => {
        if (cancelled || !canvasRef.current) {
          return;
        }

        DotLottie.setWasmUrl("/assets/lottie/dotlottie-player.wasm");

        player = new DotLottie({
          autoplay: true,
          canvas: canvasRef.current,
          loop: true,
          renderConfig: {
            autoResize: true,
            devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
            freezeOnOffscreen: true,
          },
          src: assetPath,
        });

        player.addEventListener("load", () => {
          if (!cancelled) {
            setIsAnimationReady(true);
          }
        });

        player.addEventListener("loadError", () => {
          if (!cancelled) {
            setIsAnimationReady(false);
          }
        });

        player.addEventListener("renderError", () => {
          if (!cancelled) {
            setIsAnimationReady(false);
          }
        });
      })
      .catch(() => {
        if (!cancelled) {
          setIsAnimationReady(false);
        }
      });

    return () => {
      cancelled = true;
      player?.destroy();
    };
  }, [assetPath, disableLottie, isReducedMotion]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const openPanel = () => {
    setIsOpen(true);
    onPanelOpen?.();
  };

  const dismissPanel = () => {
    setIsOpen(false);
  };

  const closePanel = () => {
    dismissPanel();
    launcherRef.current?.focus();
  };

  return (
    <aside
      className={cn(
        "pointer-events-none fixed right-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[80] flex max-w-[calc(100vw-1.5rem)] flex-col items-end gap-2 sm:right-6 sm:bottom-6 sm:gap-3",
        className,
      )}
      aria-label="Lumi assistant"
    >
      {isOpen ? (
        <section
          className="border-border bg-background pointer-events-auto max-h-[min(42rem,calc(100vh-2rem))] w-[min(24rem,calc(100vw-1.5rem))] overflow-y-auto rounded-lg border p-4 shadow-2xl sm:p-5"
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={panelTitleId}
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-sky-600 uppercase dark:text-sky-400">
                WebMayestro assistant
              </p>
              <h2
                id={panelTitleId}
                className="text-foreground mt-1 text-lg font-semibold"
              >
                Ask Lumi
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closePanel}
              className="border-border text-muted-foreground hover:bg-muted hover:text-foreground inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:outline-none"
              aria-label="Close Lumi chat"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          {renderPanel ? (
            renderPanel({ close: dismissPanel })
          ) : (
            <LumiPanelPlaceholder close={closePanel} />
          )}
        </section>
      ) : null}

      {!isOpen ? (
        <span className="border-border bg-card text-foreground pointer-events-none hidden items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm sm:inline-flex">
          <MessageCircle className="size-3.5 text-sky-600 dark:text-sky-300" />
          Ask Lumi
        </span>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        onClick={isOpen ? closePanel : openPanel}
        className="lumi-pet-launcher border-border bg-card focus-visible:ring-offset-background pointer-events-auto relative flex size-16 items-center justify-center overflow-hidden rounded-full border shadow-xl transition-shadow hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:outline-none sm:size-[4.5rem]"
        aria-label={isOpen ? "Collapse Lumi chat" : "Open Lumi chat"}
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
      >
        <canvas
          ref={canvasRef}
          className={cn(
            "absolute inset-0 size-full transition-opacity",
            isAnimationReady && !isReducedMotion ? "opacity-100" : "opacity-0",
          )}
          aria-hidden="true"
        />
        <span
          className={cn(
            "flex size-full items-center justify-center bg-sky-100 text-sky-700 transition-opacity dark:bg-sky-950/70 dark:text-sky-300",
            isAnimationReady && !isReducedMotion
              ? "pointer-events-none absolute opacity-0"
              : "opacity-100",
          )}
          aria-hidden="true"
        >
          <Bot className="size-7 sm:size-8" strokeWidth={1.75} />
        </span>
        <span className="sr-only">Lumi, WebMayestro guide</span>
      </button>

      {!isOpen ? (
        <span className="sr-only">
          Select the Lumi launcher to open the WebMayestro guide.
        </span>
      ) : null}
    </aside>
  );
}

export { DEFAULT_ASSET_PATH };
