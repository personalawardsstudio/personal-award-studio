import Link from "next/link";
import type { ReactNode } from "react";

const primary =
  "inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink transition-colors hover:bg-accent-soft";
const secondary =
  "inline-flex h-12 items-center justify-center rounded-full border border-line-strong px-6 text-sm text-foreground transition-colors hover:border-accent hover:text-accent-soft";

export function CtaPair({
  className = "",
  primaryLabel = "Állatportrét kérek",
  secondaryLabel = "Díjat kérek egy alkalomra",
}: {
  className?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`.trim()}>
      <Link href="/kapcsolat?tema=portre" className={primary}>
        {primaryLabel}
      </Link>
      <Link href="/kapcsolat?tema=dij" className={secondary}>
        {secondaryLabel}
      </Link>
    </div>
  );
}

export function CtaButton({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "link";
  className?: string;
}) {
  if (variant === "link") {
    return (
      <Link
        href={href}
        className={`inline-flex text-sm text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft ${className}`.trim()}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`${variant === "primary" ? primary : secondary} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
