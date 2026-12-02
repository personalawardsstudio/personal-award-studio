"use client";

import { useRef } from "react";
import { usePlayOnceInView } from "@/hooks/use-play-once-in-view";

export function HeroMedia() {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  usePlayOnceInView(videoRef, {
    rootRef,
    observeSection: true,
    threshold: 0.3,
  });

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full scale-105 object-cover object-[52%_40%] blur-[3px]"
        muted
        playsInline
        preload="auto"
        poster="/video/hero-print-poster.jpg"
        src="/video/hero-print.mp4"
      />
      <div className="absolute inset-0 bg-background/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
