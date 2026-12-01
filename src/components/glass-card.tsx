"use client";

import {
  createElement,
  useRef,
  type FormEventHandler,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "form";
  onSubmit?: FormEventHandler<HTMLFormElement>;
} & Omit<HTMLAttributes<HTMLElement>, "className" | "children" | "onSubmit">;

export function GlassCard({
  children,
  className = "",
  as = "div",
  onSubmit,
  ...rest
}: GlassCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    node.style.setProperty("--spot-x", `${x}%`);
    node.style.setProperty("--spot-y", `${y}%`);
  };

  return createElement(
    as,
    {
      ...rest,
      ref,
      onSubmit,
      onPointerMove,
      className: `glass-card ${className}`.trim(),
    },
    <div className="glass-card__shine" aria-hidden />,
    <div className="glass-card__body">{children}</div>,
  );
}
