"use client";

import { useEffect, useRef } from "react";

const reelStyle = `
.process-reel {
  position: absolute;
  top: 6%;
  left: -8%;
  width: min(18rem, 78%);
  height: 36%;
  object-fit: cover;
  object-position: 54% 30%;
  filter: blur(8px) saturate(0.7) brightness(0.72);
  opacity: 0.48;
  mix-blend-mode: lighten;
  -webkit-mask-image:
    linear-gradient(to right, transparent 0%, #000 16%, #000 70%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, #000 14%, #000 42%, transparent 78%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(to right, transparent 0%, #000 16%, #000 70%, transparent 100%),
    linear-gradient(to bottom, transparent 0%, #000 14%, #000 42%, transparent 78%);
  mask-composite: intersect;
}

@media (min-width: 1024px) {
  .process-reel {
    top: 4%;
    left: -3.5rem;
    width: 26rem;
    height: 82%;
    object-position: 50% 42%;
    filter: blur(7px) saturate(0.68) brightness(0.74);
    opacity: 0.5;
    -webkit-mask-image:
      linear-gradient(to right, transparent 0%, #000 16%, #000 58%, transparent 88%),
      linear-gradient(to bottom, transparent 0%, #000 8%, #000 70%, transparent 100%);
    -webkit-mask-composite: source-in;
    mask-image:
      linear-gradient(to right, transparent 0%, #000 16%, #000 58%, transparent 88%),
      linear-gradient(to bottom, transparent 0%, #000 8%, #000 70%, transparent 100%);
    mask-composite: intersect;
  }
}
`;

export function ProcessAmbient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;

    video.muted = true;
    let started = false;
    let held = false;

    const holdLastFrame = () => {
      if (held || !Number.isFinite(video.duration) || video.duration === 0) return;
      held = true;
      const frame = Math.max(0, video.duration - 0.05);
      video.pause();
      if (Math.abs(video.currentTime - frame) > 0.03) video.currentTime = frame;
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const settle = () => {
      if (reduced) holdLastFrame();
    };

    const playOnce = () => {
      if (started || reduced || held) return;
      started = true;
      video.play().catch(() => holdLastFrame());
    };

    const onTime = () => {
      if (!video.duration) return;
      if (video.currentTime >= video.duration - 0.08) holdLastFrame();
    };

    video.addEventListener("loadedmetadata", settle);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("ended", holdLastFrame);
    if (video.readyState >= 1) settle();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) playOnce();
      },
      { threshold: 0.3 },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      video.removeEventListener("loadedmetadata", settle);
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("ended", holdLastFrame);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0">
      <style>{reelStyle}</style>
      <video
        ref={videoRef}
        className="process-reel"
        muted
        playsInline
        preload="auto"
        src="/video/szobor-poz.mp4"
      />
    </div>
  );
}
