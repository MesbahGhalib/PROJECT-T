"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type LazyVideoVisualProps = {
  className?: string;
  label: string;
  posterSrc: string;
  startTime?: number;
  videoSrc: string;
};

export function LazyVideoVisual({
  className,
  label,
  posterSrc,
  startTime = 0,
  videoSrc,
}: LazyVideoVisualProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [canRenderVideo, setCanRenderVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const startPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const userAgent = navigator.userAgent.toLocaleLowerCase("en-US");
      const isFacebookBrowser =
        userAgent.includes("fbav") ||
        userAgent.includes("fban") ||
        userAgent.includes("fb_iab") ||
        userAgent.includes("facebook");

      if (isFacebookBrowser) {
        return;
      }

      const root = rootRef.current;
      if (!root) {
        setCanRenderVideo(true);
        return;
      }

      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          setCanRenderVideo(Boolean(entry?.isIntersecting));
        },
        { rootMargin: "240px 0px", threshold: 0.1 },
      );

      observerRef.current.observe(root);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      observerRef.current?.disconnect();
      observerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!canRenderVideo) {
      videoRef.current?.pause();
      return;
    }

    startPlayback();
  }, [canRenderVideo, startPlayback]);

  const revealVideoFrame = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    setIsPlaying(video.currentTime >= startTime);
  };

  return (
    <div
      ref={rootRef}
      className={cn(
        "border-border/70 bg-card/80 relative isolate aspect-[16/10] overflow-hidden rounded-[2rem] border shadow-2xl shadow-slate-950/10 dark:shadow-black/30",
        className,
      )}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url("${posterSrc}")` }}
        aria-hidden="true"
      />
      {canRenderVideo ? (
        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:hidden",
            isPlaying ? "opacity-100" : "opacity-0",
          )}
          muted
          loop
          playsInline
          preload="none"
          src={videoSrc}
          tabIndex={-1}
          onCanPlay={startPlayback}
          onLoadedData={startPlayback}
          onPlay={revealVideoFrame}
          onPlaying={revealVideoFrame}
          onTimeUpdate={revealVideoFrame}
          onPause={() => setIsPlaying(false)}
        />
      ) : null}
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-950/10 via-transparent to-slate-950/55"
        aria-hidden="true"
      />
      <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
        <span className="rounded-full border border-white/15 bg-slate-950/55 px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-sky-100 uppercase shadow-lg backdrop-blur">
          {label}
        </span>
        <span
          className="size-2 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(103,232,249,0.9)]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
