import Link from "next/link";
import { Container } from "@/components/container";
import { SiteMark } from "@/components/site-mark";
import { SocialLinks } from "@/components/social-links";
import { legalNav, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <SiteMark className="h-7 w-7 text-accent" />
              <span className="whitespace-nowrap text-sm tracking-tight">
                {site.name}
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
              {site.footerTagline}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                Oldalak
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-foreground/90 hover:text-accent">
                    Kezdőlap
                  </Link>
                </li>
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-foreground/90 hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                Jogi
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {legalNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-foreground/90 hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                Kapcsolat
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-foreground/90 hover:text-accent"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.phoneHref}
                    className="text-foreground/90 hover:text-accent"
                  >
                    {site.phone}
                  </a>
                </li>
                <li className="text-muted">
                  {site.city} · {site.legalForm}
                </li>
              </ul>
              <p className="mt-8 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                Közösség
              </p>
              <SocialLinks className="mt-4" />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {site.socials.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono tracking-wider uppercase transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
            <p className="font-mono tracking-wider uppercase">
              Layer by layer · {site.city}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
