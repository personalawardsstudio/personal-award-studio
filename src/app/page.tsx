import Image from "next/image";
import Link from "next/link";
import { BowlSections } from "@/components/bowl-sections";
import { Container } from "@/components/container";
import { CtaButton, CtaPair } from "@/components/cta-pair";
import { GlassCard } from "@/components/glass-card";
import { HeroMedia } from "@/components/hero-media";
import { ProcessAmbient } from "@/components/process-ambient";
import { ProcessSteps } from "@/components/process-steps";
import { StudioAmbient } from "@/components/studio-ambient";
import { WorkList } from "@/components/work-list";
import { homeFaqs, sculpturePrices, site } from "@/lib/site";

const works = [
  {
    title: "ZARA – egyedi dombormű francia bulldogról, fekete keretben",
    meta: "Keretes dombormű",
    note: "A portré a pajzson, a név arany betűkkel. A mögöttes kép a valódi darab.",
    show: {
      src: "/munkak/zara-keret.jpg",
      alt: "ZARA, fehér francia bulldog dombormű fekete keretben, aranyszínű névvel",
    },
    proof: {
      src: "/munkak/proof/zara.jpg",
      alt: "ZARA francia bulldog keretes portréja asztalon, valódi fényben",
    },
  },
  {
    title: "Samu – névre szóló uszkár kutyaszobor a fotói alapján",
    meta: "Kisplasztika",
    note: "Elöl a stúdiófotó, mögötte a szobor az igazi Samu mellett.",
    show: {
      src: "/munkak/samu-szobor.jpg",
      alt: "Samu, ülő fekete uszkár szobor, a név a talapzaton",
    },
    proof: {
      src: "/munkak/proof/samu.jpg",
      alt: "Samu uszkár szobra az igazi Samu mellett",
    },
  },
  {
    title: "III. Fehérpart kupa – egyedi ponty díjsorozat horgászversenyre",
    meta: "Díjsorozat",
    note: "Azonos forma, eltérő helyezés. A mögöttes kép a valódi sorozat.",
    show: {
      src: "/munkak/feherpart-sor.jpg",
      alt: "III. Fehérpart kupa: ponty díjsorozat arany-, ezüst- és rézszínben",
    },
    proof: {
      src: "/munkak/proof/feherpart.jpg",
      alt: "A III. Fehérpart kupa három pontydíja az ablaknál",
    },
  },
  {
    title: "Padel trófea – egyedi forma ütővel és labdával, gravírozott plakettel",
    meta: "Egyedi kupa",
    note: "A sportág formája a díj. A mögöttes kép a kész, átadott darab.",
    show: {
      src: "/munkak/padel-kupa.jpg",
      alt: "Aranyszínű padel trófea ütővel és labdával, fekete talpon",
    },
    proof: {
      src: "/munkak/proof/padel.png",
      alt: "Átadott padel trófea feliratos plakettel",
    },
  },
  {
    title: "Pablo – francia bulldog portré díszpajzson",
    meta: "Pajzs",
    note: "Elöl a pajzs stúdiófotója, mögötte a valódi darab kézben — nem az álló kisplasztika.",
    show: {
      src: "/munkak/pajzs.jpg",
      alt: "Pablo, francia bulldog portré pajzson, elölről",
      label: "Elöl",
    },
    proof: {
      src: "/munkak/proof/pablo.jpg",
      alt: "Pablo francia bulldog pajzsa tenyérben",
      label: "Hátul",
    },
  },
  {
    title: "Padel érem – egyedi tervezésű, logózott érem ezüst szalaggal",
    meta: "Egyedi érem",
    note: "A logó az éremlapra kerül. A mögöttes kép a valódi darab.",
    show: {
      src: "/munkak/erem.jpg",
      alt: "Fekete padel érem logóval, ezüst szalaggal",
    },
    proof: {
      src: "/munkak/proof/erem.jpg",
      alt: "Padel érem szalaggal, valódi fényben",
    },
  },
];

const steps = [
  {
    title: "Alkalom",
    text: "Írd meg, kiről vagy miről szól a tárgy – a kedvenced nevét vagy az eseményt –, és ha van, a tervezett átadás dátumát is.",
  },
  {
    title: "Irány",
    text: "Egyeztetjük a portré formáját vagy a díj motívumát. A keret, a talp és a felirat is része az elképzelésnek.",
  },
  {
    title: "Modell",
    text: "Elkészítjük a térbeli modellt, megmutatjuk neked, és csak a jóváhagyásod után kezdünk nyomtatni.",
  },
  {
    title: "Gyártás",
    text: "A modellből nyomtatott tárgy lesz. A felületet kézzel alakítjuk, a név pedig a kész darab része marad.",
  },
  {
    title: "Átadás",
    text: "Az átvétel és a szállítás módját az ajánlatban rögzítjük, az alkalomhoz igazítva.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo-stack.jpg`,
  description:
    "Kutyaszobor, keretes állatportré, egyedi kupa, érem és díjsorozat saját budapesti műhelyből.",
  email: site.email,
  telephone: "+36304591699",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "HU",
  },
  sameAs: site.socials.map((item) => item.href),
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      <section className="relative isolate min-h-[100svh] overflow-hidden border-b border-line">
        <HeroMedia />
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-center px-5 pt-32 pb-16 sm:px-8 lg:px-[max(2rem,calc((100%-72rem)/2+2rem))] lg:pb-24">
          <p className="animate-rise font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            {site.name} · {site.city}
          </p>
          <h1
            className="animate-rise mt-6 max-w-2xl font-display text-[2.55rem] leading-[1.06] text-balance sm:text-5xl lg:text-[3.15rem] xl:text-[3.5rem]"
            style={{ animationDelay: "0.12s" }}
          >
            Állatportré névvel.{" "}
            <em className="italic text-accent-soft">
              Egyedi kupa és érem az alkalomhoz.
            </em>
          </h1>
          <p
            className="animate-rise mt-6 max-w-md text-base leading-7 text-muted sm:text-lg"
            style={{ animationDelay: "0.24s" }}
          >
            {site.heroLede}
          </p>
          <div
            className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "0.36s" }}
          >
            <Link
              href="/kapcsolat?tema=portre"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
            >
              Állatportrét kérek
            </Link>
            <Link
              href="/kapcsolat?tema=dij"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong bg-background/30 px-6 text-sm text-foreground backdrop-blur-sm transition-colors hover:border-accent hover:text-accent-soft"
            >
              Díjat kérek egy alkalomra
            </Link>
          </div>
          <Link
            href="/#szobrok"
            className="animate-rise group mt-12 inline-flex w-fit items-center gap-3 rounded-full border border-line bg-background/40 py-2 pr-4 pl-2 backdrop-blur-sm transition-colors hover:border-accent/60"
            style={{ animationDelay: "0.5s" }}
          >
            <span className="rounded-full bg-accent/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-accent-soft uppercase">
              {sculpturePrices[0].price}-tól
            </span>
            <span className="text-sm text-foreground/85 transition-colors group-hover:text-accent-soft">
              Kutyaszobor · {site.city}i műhely
            </span>
          </Link>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            01 — Hogyan készül
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl text-balance sm:text-4xl">
            Hogyan készül a portré és a díj?
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <GlassCard as="article" className="p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-3">
                <div className="glow-frame relative aspect-[3/4] overflow-hidden rounded-sm bg-[#100f0d]">
                  <Image
                    src="/munkak/folyamat/samu-foto.jpg"
                    alt="Samu, az igazi uszkár: a kiinduló fotó a szoborhoz"
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 18vw, 42vw"
                  />
                </div>
                <div className="glow-frame relative aspect-[3/4] overflow-hidden rounded-sm bg-[#100f0d]">
                  <Image
                    src="/munkak/folyamat/pablo-foto.jpg"
                    alt="Pablo, az igazi francia bulldog: a kiinduló fotó"
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 18vw, 42vw"
                  />
                </div>
              </div>
              <h3 className="mt-7 font-display text-2xl">Amit te adsz</h3>
              <p className="mt-4 text-sm leading-6 text-muted">
                Ha állatportrét szeretnél, csak küldj néhány jól sikerült fotót
                a kutyádról vagy macskádról, és írd meg a nevét. Egyedi díjnál
                mesélj az alkalomról, add meg a darabszámot, a helyezéseket, és
                ha van logótok, csatold azt is.
              </p>
            </GlassCard>
            <GlassCard as="article" className="p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-3">
                <div className="glow-frame relative aspect-[3/4] overflow-hidden rounded-sm bg-[#100f0d]">
                  <Image
                    src="/munkak/folyamat/samu-szobor.jpg"
                    alt="Samu kész szobra a fotó alapján"
                    fill
                    className="object-contain p-2"
                    sizes="(min-width: 768px) 18vw, 42vw"
                  />
                </div>
                <div className="glow-frame relative aspect-[3/4] overflow-hidden rounded-sm bg-[#100f0d]">
                  <Image
                    src="/munkak/folyamat/pablo-szobor.jpg"
                    alt="Pablo kész portréja a fotó alapján"
                    fill
                    className="object-contain p-2"
                    sizes="(min-width: 768px) 18vw, 42vw"
                  />
                </div>
              </div>
              <h3 className="mt-7 font-display text-2xl">Amit mi készítünk</h3>
              <p className="mt-4 text-sm leading-6 text-muted">
                A fotó vagy az esemény hangulata alapján megtervezzük a 3D
                modellt, majd modern 3D nyomtatással ({site.tech}{" "}
                technológiával, strapabíró {site.materials} anyagból) keltjük
                életre. A nyers nyomatot kézzel dolgozzuk el, végül pedig
                stabil talpat vagy elegáns keretet kap.
              </p>
            </GlassCard>
          </div>
          <CtaPair className="mt-10" />
        </Container>
      </section>

      <section
        id="szobrok"
        className="scroll-mt-24 border-t border-line bg-[#0c0b0a]"
      >
        <Container className="py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative mx-auto w-full max-w-[26rem]">
              <div className="absolute top-3 right-3 z-20 hidden w-28 overflow-hidden rounded-sm border border-line bg-[#100f0d] shadow-[0_12px_28px_rgba(0,0,0,0.45)] sm:block">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/munkak/proof/samu.jpg"
                    alt="Samu uszkár szobra az igazi Samu mellett"
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <p className="px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                  Valódi darab
                </p>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-line bg-[#100f0d]">
                <Image
                  src="/munkak/samu-szobor.jpg"
                  alt="Samu, ülő fekete uszkár szobor, a név a talapzaton"
                  fill
                  className="object-contain p-5 pb-36 sm:p-8 sm:pb-40"
                  sizes="(min-width: 1024px) 26rem, 88vw"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-background from-40% via-background/85 to-transparent px-5 pt-16 pb-5 sm:px-6 sm:pb-6">
                  <div className="space-y-3 border-t border-line pt-4">
                    {sculpturePrices.map((row) => (
                      <div
                        key={row.size}
                        className="flex items-baseline justify-between gap-6"
                      >
                        <span className="shrink-0 font-display text-xl text-foreground sm:text-2xl">
                          {row.size}
                        </span>
                        <span className="whitespace-nowrap font-mono text-sm tracking-wide text-accent sm:text-base">
                          {row.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                02 — Kutyaszobor
              </p>
              <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl lg:text-6xl">
                Kutyaszobor fotóról, névvel. Fix méret, fix ár.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                Kézzel utómunkázott kutyaszobor a saját fotóid alapján,
                kedvenced nevével a talapzaton. Három fix méret közül
                választhatsz, átlátható árakon – a keretes portrékra és a
                díjsorozatokra pedig egyedi ajánlatot adunk.
              </p>
              <p className="mt-6 text-xs leading-5 text-muted">
                Az ár a személyes állatszoborra vonatkozik. Szállítás és
                különleges utómunka az ajánlatban.
              </p>
              <CtaButton href="/kapcsolat?tema=portre" className="mt-8">
                Állatportrét kérek
              </CtaButton>
            </div>
          </div>
        </Container>
      </section>

      <BowlSections />

      <section
        id="folyamat"
        className="relative scroll-mt-24 overflow-hidden border-t border-line py-24 sm:py-32"
      >
        <ProcessAmbient />
        <Container className="relative">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                03 — Folyamat
              </p>
              <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
                Öt lépés a fotótól az átadásig
              </h2>
              <CtaPair className="mt-8" />
            </div>
            <div className="lg:col-span-8">
              <ProcessSteps steps={steps} />
            </div>
          </div>
        </Container>
      </section>

      <section className="relative isolate min-h-[36rem] overflow-hidden border-t border-line py-24 sm:min-h-[40rem] sm:py-32">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
          <Image
            src="/brand/ket-ajto-bg-v4.jpg"
            alt=""
            fill
            priority
            className="object-cover object-[50%_72%] scale-105 blur-[6px]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-background/28" />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent" />
        </div>
        <Container className="relative z-10">
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            04 — Két ajtó
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <GlassCard as="article" className="p-8 sm:p-10">
              <h2 className="font-display text-3xl">
                Személyes állatportré: kutya, macska
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted">
                A kutyád vagy macskád felismerhető vonásai kerülnek a tárgyra, a
                nevével együtt. Keretes domborműként vagy kis szoborként,
                talapzaton készül.{" "}
                <Link
                  href="/#munkak"
                  className="text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft"
                >
                  Samu szobra az igazi kutya mellett
                </Link>{" "}
                látható: az ülő uszkár tartása a szobron is visszaköszön.
              </p>
              <CtaButton href="/kapcsolat?tema=portre" className="mt-8">
                Állatportrét kérek
              </CtaButton>
            </GlassCard>
            <GlassCard as="article" className="p-8 sm:p-10">
              <h2 className="font-display text-3xl">
                Egyedi kupa, érem és díjsorozat
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted">
                A díj formája is az eseményhez tartozik, nem csak a felirat. A{" "}
                <Link
                  href="/#munkak"
                  className="text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft"
                >
                  III. Fehérpart kupa díjsorozat
                </Link>{" "}
                pontyszobrai közös formát kaptak, a helyezést szín és felirat
                jelöli. Egyedi kupa, érem vagy teljes díjsorozat készülhet
                horgászversenyre, sporteseményre vagy céges alkalomra.
              </p>
              <CtaButton
                href="/kapcsolat?tema=dij"
                variant="secondary"
                className="mt-8"
              >
                Díjat kérek egy alkalomra
              </CtaButton>
            </GlassCard>
          </div>
        </Container>
      </section>

      <section id="munkak" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
        <Container>
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
              05 — Munkák
            </p>
            <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
              Munkák: állatportrék és egyedi díjak
            </h2>
            <p className="mt-5 text-sm leading-6 text-muted">
              A kisebb bemutatófotó előtt áll. Mögötte a kézben vagy asztalon
              készült felvétel — így látszik, hogy nyomtatott tárgyról van szó,
              nem csak látványtervről.
            </p>
          </div>

          <WorkList works={works} />
          <CtaPair className="mt-14" />
        </Container>
      </section>

      <section className="studio relative isolate overflow-hidden border-t border-line">
        <StudioAmbient />
        <Container className="relative z-10 flex min-h-[44rem] items-center py-24 sm:min-h-[48rem] sm:py-32">
          <div className="max-w-xl">
            <div className="studio-reveal flex items-center gap-4">
              <span className="relative block h-12 w-20 shrink-0">
                <Image
                  src="/brand/logo-stack.jpg"
                  alt=""
                  fill
                  className="object-contain object-left mix-blend-lighten"
                  sizes="80px"
                  aria-hidden
                />
              </span>
              <span className="h-px w-10 bg-accent/50" />
              <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                06 — A stúdió
              </p>
            </div>
            <h2
              className="studio-reveal mt-8 font-display text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl"
              style={{ "--reveal-i": 1 } as React.CSSProperties}
            >
              A műhely, ahol a{" "}
              <em className="text-accent-soft">forma</em> is személyes.
            </h2>
            <p
              className="studio-reveal mt-7 max-w-md text-base leading-7 text-muted"
              style={{ "--reveal-i": 2 } as React.CSSProperties}
            >
              A katalóguskupán gyakran csak a gravírozás személyes. A nyers
              nyomat még nem kész díj. A {site.name} a kettő között dolgozik:
              egyedi díjat és állatportrét tervez, az alkalomhoz vagy az
              állathoz igazítva.
            </p>
            <dl
              className="studio-reveal mt-10 grid max-w-lg grid-cols-3 border-t border-line-strong"
              style={{ "--reveal-i": 3 } as React.CSSProperties}
            >
              {[
                { k: site.city, v: "saját műhely" },
                { k: "Egy kéz", v: "tervtől az átadásig" },
                { k: site.tech, v: site.materials },
              ].map((item) => (
                <div key={item.k} className="pt-5 pr-4">
                  <dt className="font-display text-2xl text-foreground">
                    {item.k}
                  </dt>
                  <dd className="mt-1 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                    {item.v}
                  </dd>
                </div>
              ))}
            </dl>
            <div
              className="studio-reveal mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
              style={{ "--reveal-i": 4 } as React.CSSProperties}
            >
              <CtaButton href="/kapcsolat">Írj nekünk</CtaButton>
              <CtaButton href="/rolunk" variant="link">
                A budapesti műhelyről bővebben
              </CtaButton>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
              07 — Kérdések
            </p>
            <h2 className="mt-4 font-display text-4xl text-balance">
              Gyakori kérdések kutyaszoborról és egyedi díjról
            </h2>
          </div>
          <div className="lg:col-span-8">
            {homeFaqs.map((item) => (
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
                {item.q === "Mennyibe kerül egy kutyaszobor?" ? (
                  <p className="mt-3">
                    <Link
                      href="/#szobrok"
                      className="text-sm text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft"
                    >
                      Kutyaszobor árak
                    </Link>
                  </p>
                ) : null}
              </details>
            ))}
            <CtaPair className="mt-10" />
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 sm:py-28">
        <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
              Következő lépés
            </p>
            <h2 className="mt-4 max-w-xl font-display text-4xl text-balance sm:text-5xl">
              Kinek készül a következő tárgy?
            </h2>
          </div>
          <CtaPair />
        </Container>
      </section>
    </main>
  );
}
