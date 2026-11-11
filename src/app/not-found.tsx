import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center py-32">
      <Container>
        <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
          404
        </p>
        <h1 className="mt-4 font-display text-5xl">Ez a réteg üres.</h1>
        <p className="mt-4 max-w-md text-muted">
          Az oldal nem található. Lépj vissza a műhelybe, vagy írj, ha egy díjat
          keresel.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-full bg-accent px-6 text-sm font-medium text-ink hover:bg-accent-soft"
          >
            Kezdőlap
          </Link>
          <Link
            href="/kapcsolat"
            className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-sm hover:border-accent"
          >
            Kapcsolat
          </Link>
        </div>
      </Container>
    </main>
  );
}
