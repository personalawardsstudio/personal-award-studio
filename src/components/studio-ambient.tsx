"use client";

import { useEffect, useRef } from "react";
import { usePlayOnceInView } from "@/hooks/use-play-once-in-view";

const studioStyle = `
.studio {
  --statue-x: 50%;
}

.studio-glow {
  position: absolute;
  top: 48%;
  left: var(--statue-x);
  width: min(46rem, 120vw);
  aspect-ratio: 1;
  translate: -50% -50%;
  background: radial-gradient(
    circle,
    rgba(217, 193, 154, 0.2) 0%,
    rgba(176, 141, 92, 0.08) 38%,
    transparent 66%
  );
  opacity: 0;
  transition: opacity 1.8s ease 0.2s;
}

.studio-stage {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--statue-x);
  width: min(56rem, 140vw);
  translate: -50% 0;
  opacity: 0;
  scale: 1.06;
  -webkit-mask-image: radial-gradient(ellipse 30% 50% at 50% 46%, #000 30%, rgba(0, 0, 0, 0.55) 62%, transparent 100%);
  mask-image: radial-gradient(ellipse 30% 50% at 50% 46%, #000 30%, rgba(0, 0, 0, 0.55) 62%, transparent 100%);
  transition:
    opacity 1.6s ease,
    scale 2.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.studio-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: blur(2.5px) brightness(0.6) saturate(0.85) contrast(1.25);
}

.studio-floor {
  position: absolute;
  bottom: 9%;
  left: var(--statue-x);
  width: min(30rem, 80vw);
  height: 4rem;
  translate: -50% 0;
  background: radial-gradient(ellipse at center, rgba(217, 193, 154, 0.14), transparent 70%);
  opacity: 0;
  transition: opacity 1.8s ease 0.6s;
}

.studio.is-visible .studio-glow,
.studio.is-visible .studio-floor {
  opacity: 1;
}

.studio.is-visible .studio-stage {
  opacity: 0.6;
  scale: 1;
}

.studio-reveal {
  --reveal-i: 0;
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(0.15s + var(--reveal-i) * 0.12s);
}

.studio.is-visible .studio-reveal {
  opacity: 1;
  transform: none;
}

@media (min-width: 1024px) {
  .studio {
    --statue-x: 72%;
  }

  .studio.is-visible .studio-stage {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .studio-glow,
  .studio-stage,
  .studio-floor,
  .studio-reveal {
    transition: none !important;
  }

  .studio .studio-glow,
  .studio .studio-floor,
  .studio .studio-reveal {
    opacity: 1;
    transform: none;
  }

  .studio .studio-stage {
    opacity: 0.6;
    scale: 1;
  }
}

@media (prefers-reduced-motion: reduce) and (min-width: 1024px) {
  .studio .studio-stage {
    opacity: 1;
  }
}
`;

export function StudioAmbient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  usePlayOnceInView(videoRef, {
    rootRef,
    observeSection: true,
    threshold: 0.22,
  });

  useEffect(() => {
    const section = rootRef.current?.closest("section");
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        section.classList.add("is-visible");
        observer.disconnect();
      },
      { threshold: 0.18 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <style>{studioStyle}</style>
      <div className="studio-glow" />
      <div className="studio-stage">
        <video
          ref={videoRef}
          className="studio-video"
          muted
          playsInline
          preload="auto"
          poster="/video/szobor-poz-poster.jpg"
          src="/video/szobor-poz.mp4"
        />
      </div>
      <div className="studio-floor" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/55 to-transparent lg:from-background lg:via-background/25" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
