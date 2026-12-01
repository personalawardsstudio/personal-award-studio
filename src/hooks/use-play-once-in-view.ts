"use client";

import { useEffect, type RefObject } from "react";

type Options = {
  /** Element to observe; defaults to the video itself. */
  rootRef?: RefObject<Element | null>;
  /** If true, observe the closest section ancestor of rootRef/video. */
  observeSection?: boolean;
  threshold?: number;
  rootMargin?: string;
};

/**
 * Plays a muted video once when it enters the viewport, holds the last frame,
 * then resets to the start when it leaves so the next visit plays from frame 1.
 */
export function usePlayOnceInView(
  videoRef: RefObject<HTMLVideoElement | null>,
  options: Options = {},
) {
  const {
    rootRef,
    observeSection = false,
    threshold = 0.28,
    rootMargin = "0px",
  } = options;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const base = rootRef?.current ?? video;
    const target =
      observeSection && base instanceof Element
        ? (base.closest("section") ?? base)
        : base;

    video.muted = true;
    video.loop = false;
    video.playsInline = true;

    let held = false;
    let playingPass = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const holdLastFrame = () => {
      if (!Number.isFinite(video.duration) || video.duration === 0) return;
      held = true;
      playingPass = false;
      const frame = Math.max(0, video.duration - 0.05);
      video.pause();
      if (Math.abs(video.currentTime - frame) > 0.03) {
        video.currentTime = frame;
      }
    };

    const resetToStart = () => {
      held = false;
      playingPass = false;
      video.pause();
      if (video.currentTime > 0.02) video.currentTime = 0;
    };

    const beginPass = () => {
      if (reduced || playingPass || held) return;
      playingPass = true;
      const start = () => {
        video.currentTime = 0;
        video.play().catch(() => holdLastFrame());
      };
      if (video.readyState >= 2) start();
      else video.addEventListener("canplay", start, { once: true });
    };

    const onTime = () => {
      if (!playingPass || !video.duration) return;
      if (video.currentTime >= video.duration - 0.08) holdLastFrame();
    };

    video.addEventListener("timeupdate", onTime);
    video.addEventListener("ended", holdLastFrame);

    if (reduced) {
      const freeze = () => holdLastFrame();
      if (video.readyState >= 1) freeze();
      else video.addEventListener("loadedmetadata", freeze, { once: true });
      return () => {
        video.removeEventListener("timeupdate", onTime);
        video.removeEventListener("ended", holdLastFrame);
      };
    }

    resetToStart();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) beginPass();
        else resetToStart();
      },
      { threshold, rootMargin },
    );
    observer.observe(target);

    return () => {
      observer.disconnect();
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("ended", holdLastFrame);
    };
  }, [videoRef, rootRef, observeSection, threshold, rootMargin]);
}
