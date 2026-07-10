"use client";

import Link from "next/link";
import { Bot, Send, X } from "lucide-react";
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
import { cn } from "@/lib/utils";

const DEFAULT_ASSET_PATH = "/assets/lottie/lumi-robot.json";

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

function LumiPanelPlaceholder({ close }: { close: () => void }) {
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const onTurnstileToken = useCallback(
    (token: string) => setTurnstileToken(token),
    [],
  );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim() || !turnstileToken) return;
    setIsSending(true);
    setError("");
    setAnswer("");
    try {
      const response = await fetch("/api/lumi/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message, turnstileToken }),
      });
      const text = await response.text();
      if (!response.ok) {
        setError(
          JSON.parse(text).message || "Lumi is temporarily unavailable.",
        );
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
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-foreground text-lg font-semibold">
          Hi, I&apos;m Lumi.
        </p>
        <p className="text-muted-foreground text-sm leading-6">
          I&apos;m WebMayestro&apos;s grounded guide. Ask about the product, use
          cases, demo, pricing, security, or your next step.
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
        <TurnstileField action="lumi-chat" onTokenChange={onTurnstileToken} />
        <button
          type="submit"
          disabled={isSending || !message.trim() || !turnstileToken}
          className="disabled:bg-muted disabled:text-muted-foreground inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-3 py-2.5 text-sm font-medium text-white hover:bg-sky-700"
        >
          <Send className="size-4" aria-hidden="true" />
          {isSending ? "Thinking..." : "Ask Lumi"}
        </button>
        {error ? (
          <p role="status" className="text-destructive text-sm">
            {error}
          </p>
        ) : null}
        {answer ? (
          <p className="border-border bg-card text-foreground rounded-lg border p-3 text-sm leading-6">
            {answer}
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
    if (isReducedMotion || !canvasRef.current) {
      return;
    }

    let cancelled = false;
    let player: LumiPlayer | undefined;

    void import("@lottiefiles/dotlottie-web")
      .then(({ DotLottie }) => {
        if (cancelled || !canvasRef.current) {
          return;
        }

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
  }, [assetPath, isReducedMotion]);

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
        "pointer-events-none fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6",
        className,
      )}
      aria-label="Lumi assistant"
    >
      {isOpen ? (
        <section
          className="border-border bg-background pointer-events-auto w-[min(23rem,calc(100vw-2rem))] rounded-lg border p-5 shadow-2xl"
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={panelTitleId}
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-sky-600 uppercase dark:text-sky-400">
                WebMayestro guide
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
        <span className="border-border bg-card text-foreground pointer-events-none hidden rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm sm:inline-flex">
          Ask Lumi
        </span>
      ) : null}

      <button
        ref={launcherRef}
        type="button"
        onClick={isOpen ? closePanel : openPanel}
        className="lumi-pet-launcher border-border bg-card focus-visible:ring-offset-background focus-visible:ring-offset-background pointer-events-auto relative flex size-14 items-center justify-center overflow-hidden rounded-full border shadow-lg transition-shadow focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:outline-none sm:size-[4.5rem]"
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
