import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rólunk – budapesti műhely",
  description:
    "Ki készíti a kutyaszobrokat és az egyedi díjakat? A Personal Awards Studio budapesti műhelye, saját munkákkal: Samu, ZARA, Fehérpart kupa.",
  alternates: { canonical: "/rolunk" },
};

const faqs = [
  {
    q: "Mi a stúdió profilja?",
    a: "Személyes állatportré és egyedi díj, kupa, érem, díjsorozat. Egyéni vállalkozó, Budapest.",
  },
  {
    q: "Milyen technológiával dolgoztok?",
    a: `${site.tech} technológia, anyagok: ${site.materials}.`,
  },
  {
    q: "A bemutatott munkák saját készítésűek?",
    a: "Igen. A bemutatott portrék, a Fehérpart kupa díjai és a padeltrófea saját munkák. Nem inspirációs képként szerepelnek.",
  },
  {
    q: "Hol működik a műhely?",
    a: `${site.city}. Személyes átvétel csak egyeztetés után.`,
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Rólunk"
        title={`A ${site.name} műhelye`}
        lede={`Kutyaszobrot, keretes állatportrét, egyedi kupát és érmet készítünk. A forma az állathoz vagy az alkalomhoz igazodik, nem csak a felirat. Saját műhely ${site.city}en, egyéni vállalkozásként.`}
      />

      <section className="py-20 sm:py-28">
        <Container className="max-w-3xl space-y-5 text-base leading-7 text-muted">
          <p>
            A {site.name} kutyaszobrot, keretes állatportrét, egyedi kupát és
            érmet készít. A forma az alkalomhoz vagy a címzetthez igazodik — nem
            csak a felirat.
          </p>
          <p>
            {site.tech} technológiával dolgozunk, {site.materials} anyagból.{" "}
            {site.city}. {site.legalForm}.
          </p>
          <p>
            Elérhetőség: {site.email}, {site.phone}.
          </p>
          <p>
            <Link
              href="/#munkak"
              className="text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft"
            >
              Nézd meg a munkákat
            </Link>
          </p>
        </Container>
      </section>

      <section className="border-t border-line py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:col-span-4">
            Gyakori kérdések
          </h2>
          <div className="lg:col-span-8">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group border-t border-line py-6 last:border-b"
              >
                <summary className="cursor-pointer list-none font-display text-xl [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-6">
                    {item.q}
                    <span className="text-accent transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-16">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-display text-2xl sm:text-3xl">
            Kinek készül a következő tárgy?
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/kapcsolat?tema=portre"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink hover:bg-accent-soft"
            >
              Állatportrét kérek
            </Link>
            <Link
              href="/kapcsolat?tema=dij"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong px-6 text-sm hover:border-accent"
            >
              Díjat kérek egy alkalomra
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
