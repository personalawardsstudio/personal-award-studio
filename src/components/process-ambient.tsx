"use client";

import { useRef } from "react";
import { usePlayOnceInView } from "@/hooks/use-play-once-in-view";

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

  usePlayOnceInView(videoRef, {
    rootRef,
    observeSection: true,
    threshold: 0.22,
  });

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0">
      <style>{reelStyle}</style>
      <video
        ref={videoRef}
        className="process-reel"
        muted
        playsInline
        preload="auto"
        poster="/video/process-extrude-poster.jpg"
        src="/video/process-extrude.mp4"
      />
    </div>
  );
}
