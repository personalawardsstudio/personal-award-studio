"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteMark } from "@/components/site-mark";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-line bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground"
          onClick={() => setOpen(false)}
        >
          <SiteMark className="h-8 w-8 shrink-0 text-accent" />
          <span className="whitespace-nowrap text-sm tracking-tight">
            Personal Awards
            <span className="hidden text-muted sm:inline"> Studio</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] tracking-wide text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          {site.socials.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] tracking-wide text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/kapcsolat"
            className="inline-flex h-9 items-center rounded-full bg-accent px-4 text-[13px] font-medium text-ink transition-colors hover:bg-accent-soft"
          >
            Ajánlatkérés
          </Link>
        </nav>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
          onClick={() => setOpen((value) => !value)}
        >
          <span
            className={`absolute h-px w-5 bg-foreground transition ${open ? "translate-y-0 rotate-45" : "-translate-y-1.5"}`}
          />
          <span
            className={`absolute h-px w-5 bg-foreground transition ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`absolute h-px w-5 bg-foreground transition ${open ? "translate-y-0 -rotate-45" : "translate-y-1.5"}`}
          />
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-lg text-foreground"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {site.socials.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-lg text-foreground"
                onClick={() => setOpen(false)}
              >
                {item.label}
                <span className="ml-2 text-sm text-muted">{item.handle}</span>
              </a>
            ))}
            <Link
              href="/kapcsolat"
              className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-accent text-sm font-medium text-ink"
              onClick={() => setOpen(false)}
            >
              Ajánlatot kérek
            </Link>
            <p className="mt-6 font-mono text-[11px] tracking-widest text-muted uppercase">
              {site.city} · {site.email}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
