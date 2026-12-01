"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Step = {
  title: string;
  text: string;
};

export function ProcessSteps({ steps }: { steps: readonly Step[] }) {
  const rootRef = useRef<HTMLOListElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.22, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <ol
      ref={rootRef}
      className={`process-flow ${visible ? "is-visible" : ""}`}
      aria-label="Öt lépés a fotótól az átadásig"
    >
      <span className="process-flow__rail" aria-hidden />
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="process-flow__step"
          style={{ "--step-i": index } as CSSProperties}
        >
          <div className="process-flow__node" aria-hidden>
            <span className="process-flow__pulse" />
            <span className="process-flow__num">0{index + 1}</span>
          </div>
          <div className="process-flow__card">
            <h3 className="font-display text-2xl text-foreground">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted sm:mt-0 sm:max-w-none">
              {step.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
