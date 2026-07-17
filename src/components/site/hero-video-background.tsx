"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type HeroVideoBackgroundProps = {
  className?: string;
  posterSrc: string;
  videoSrc: string;
};

export function HeroVideoBackground({
  className,
  posterSrc,
  videoSrc,
}: HeroVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldRenderVideo, setShouldRenderVideo] = useState(false);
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

      setShouldRenderVideo(!isFacebookBrowser);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!shouldRenderVideo) {
      return;
    }

    startPlayback();

    const restartWhenVisible = () => {
      if (document.visibilityState === "visible") {
        startPlayback();
      }
    };

    document.addEventListener("visibilitychange", restartWhenVisible);
    return () => {
      document.removeEventListener("visibilitychange", restartWhenVisible);
    };
  }, [shouldRenderVideo, startPlayback]);

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 -z-30 overflow-hidden",
        className,
      )}
      style={{
        backgroundImage: `url("${posterSrc}")`,
        backgroundPosition: "center top",
        backgroundSize: "cover",
      }}
      aria-hidden="true"
    >
      {shouldRenderVideo ? (
        <video
          ref={videoRef}
          className={cn(
            "h-[calc(100%+3.5rem)] w-full -translate-y-14 object-cover object-top transition-opacity duration-500 motion-reduce:hidden sm:h-[calc(100%+6rem)] sm:-translate-y-24 lg:h-[calc(100%+8rem)] lg:-translate-y-32",
            isPlaying ? "opacity-90" : "opacity-0",
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          src={videoSrc}
          tabIndex={-1}
          onCanPlay={startPlayback}
          onLoadedData={startPlayback}
          onPlay={() => setIsPlaying(true)}
          onPlaying={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      ) : null}
    </div>
  );
}
