"use client";

import { useEffect } from "react";

export function CursorLight() {
  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) {
      root.classList.remove("has-cursor-light");
      return;
    }

    root.classList.add("has-cursor-light");

    const onMove = (event: PointerEvent) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      root.classList.remove("has-cursor-light");
    };
  }, []);

  return <div className="cursor-light" aria-hidden />;
}
