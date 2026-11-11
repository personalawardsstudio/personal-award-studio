import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { HeroMedia } from "@/components/hero-media";
import { ProcessAmbient } from "@/components/process-ambient";
import { WorkList } from "@/components/work-list";
import { sculpturePrices, site } from "@/lib/site";

const works = [
  {
    title: "ZARA",
    meta: "Francia bulldog · keretes dombormű",
    note: "A portré a pajzson, a név arany betűkkel. A mögöttes kép a valódi darab.",
    show: {
      src: "/munkak/zara-keret.jpg",
      alt: "ZARA, fehér francia bulldog dombormű fekete keretben",
    },
    proof: {
      src: "/munkak/proof/zara.jpg",
      alt: "ZARA keretes portré a valódi fényben, asztalon",
    },
  },
  {
    title: "Samu",
    meta: "Uszkár kisplasztika · név a talpon",
    note: "Elöl a stúdiófotó, mögötte a szobor az igazi Samu mellett.",
    show: {
      src: "/munkak/samu-szobor.jpg",
      alt: "Samu, fekete uszkár kisplasztika, a név a talpon",
    },
    proof: {
      src: "/munkak/proof/samu.jpg",
      alt: "Samu kisplasztikája a valódi uszkár mellett",
    },
  },
  {
    title: "III. Fehérpart kupa",
    meta: "Pontydíj · arany, ezüst, réz",
    note: "Azonos forma, eltérő helyezés. A mögöttes kép a valódi sorozat.",
    show: {
      src: "/munkak/feherpart-sor.jpg",
      alt: "Három pontydíj stúdiófotója",
    },
    proof: {
      src: "/munkak/proof/feherpart.jpg",
      alt: "A három valódi Fehérpart kupa az ablaknál",
    },
  },
  {
    title: "Padel kupa",
    meta: "Ütő és labda · feliratos plakett",
    note: "A sportág formája a díj. A mögöttes kép a kész, átadott darab.",
    show: {
      src: "/munkak/padel-kupa.jpg",
      alt: "Aranyszínű padel kupa stúdiófotója",
    },
    proof: {
      src: "/munkak/proof/padel.png",
      alt: "Valódi padel kupa plakettel",
    },
  },
  {
    title: "Pablo",
    meta: "Francia bulldog · pajzs",
    note: "Elöl a pajzs stúdiófotója, mögötte a valódi darab kézben — nem az álló kisplasztika.",
    show: {
      src: "/munkak/pajzs.jpg",
      alt: "Pablo francia bulldog pajzs stúdiófotója elölről",
      label: "Elöl",
    },
    proof: {
      src: "/munkak/proof/pablo.jpg",
      alt: "Pablo pajzs a tenyérben, valódi fényben",
      label: "Hátul",
    },
  },
  {
    title: "Padel érem",
    meta: "Fekete érem · ezüst szalag",
    note: "A logó az éremlapra kerül. A mögöttes kép a valódi darab.",
    show: {
      src: "/munkak/erem.jpg",
      alt: "Padel érem stúdiófotója",
    },
    proof: {
      src: "/munkak/proof/erem.jpg",
      alt: "Valódi padel érem szalaggal",
    },
  },
];

const steps = [
  {
    title: "Alkalom",
    text: "Írd meg, kiről vagy miről szól a tárgy. Küldd el a nevet és az átadás tervezett dátumát.",
  },
  {
    title: "Irány",
    text: "A portré formáját vagy a díj motívumát egyeztetjük. A keret, a talp és a felirat is része az elképzelésnek.",
  },
  {
    title: "Modell",
    text: "Elkészítjük a térbeli modellt. A bemutatás és a jóváhagyás rendjét az ajánlat rögzíti.",
  },
  {
    title: "Gyártás",
    text: "A modellből nyomtatott tárgy lesz. A felület és a név a kész darab része.",
  },
  {
    title: "Átadás",
    text: "Az átvétel és a szállítás módját az ajánlatban rögzítjük.",
  },
];

const faqs = [
  {
    q: "Milyen fotókat küldjek a portréhoz?",
    a: "Éles képet küldj, amelyen jól látszik az arc és a testtartás. Ha van, mellékelj más nézetet is. Kevés fotónál előbb tisztázzuk, mi mutatható meg hitelesen.",
  },
  {
    q: "Mi történik, ha nem ismerek rá?",
    a: "A cél a felismerhető karakter, nem a fotografikus egyezés. Írd meg, melyik vonás nem stimmel. A modell ellenőrzését és a javítás rendjét az ajánlat rögzíti.",
  },
  {
    q: "Mennyibe kerül egy kutyaszobor?",
    a: "Fix méretárak: 15 cm 9 990 Ft, 20 cm 12 990 Ft, 25 cm 15 990 Ft. A keretes portré és a díjsorozat ára az ajánlatban szerepel.",
  },
  {
    q: "Készülhet díjsorozat különböző helyezésekkel?",
    a: "Igen. A Fehérpart kupa pontyszobrai közös formát kaptak, eltérő színnel és helyezéssel. A sorozat összetartozik, a feliratok különbözhetnek.",
  },
  {
    q: "Rákerülhet a logónk és a helyezés?",
    a: "Igen. Küldd el a grafikát és a pontos feliratokat. Az elfogadott fájlformátumot az ajánlatban egyeztetjük.",
  },
  {
    q: "Mikorra készül el, és hogyan jut el hozzám?",
    a: "A határidőt és az átadás módját az ajánlatban rögzítjük.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="border-b border-line lg:grid lg:min-h-[100svh] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 pt-32 pb-14 sm:px-8 lg:py-28 lg:pr-14 lg:pl-[max(2rem,calc((100%-72rem)/2+2rem))]">
          <p className="animate-rise font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            {site.name} · {site.city}
          </p>
          <h1 className="animate-rise mt-6 max-w-xl font-display text-[2.75rem] leading-[1.04] text-balance sm:text-6xl lg:text-[3.35rem] xl:text-[3.75rem]">
            Egyéni díjak.{" "}
            <em className="italic text-accent-soft">Szobrok. Díszek.</em>
          </h1>
          <p className="animate-rise mt-6 max-w-md text-base leading-7 text-muted sm:text-lg">
            {site.tagline}. {site.tech} technológia · {site.materials}.{" "}
            {site.legalForm}, {site.city}.
          </p>
          <div className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/kapcsolat?tema=portre"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
            >
              Mutasd a kutyádat
            </Link>
            <Link
              href="/kapcsolat?tema=dij"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong px-6 text-sm text-foreground transition-colors hover:border-accent hover:text-accent-soft"
            >
              Díjat kérek egy alkalomra
            </Link>
          </div>
        </div>
        <div className="relative lg:min-h-[100svh] lg:border-l lg:border-line">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-28 bg-gradient-to-b from-background via-background/70 to-transparent lg:block" />
          <HeroMedia />
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            01 — Hogyan készül
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-sm border border-line bg-panel p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-3">
                <div className="glow-frame relative aspect-[3/4] overflow-hidden rounded-sm bg-[#100f0d]">
                  <Image
                    src="/munkak/folyamat/samu-foto.jpg"
                    alt="Samu, a valódi uszkár — kiinduló fotó"
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 18vw, 42vw"
                  />
                </div>
                <div className="glow-frame relative aspect-[3/4] overflow-hidden rounded-sm bg-[#100f0d]">
                  <Image
                    src="/munkak/folyamat/pablo-foto.jpg"
                    alt="Pablo, a valódi francia bulldog — kiinduló fotó"
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 18vw, 42vw"
                  />
                </div>
              </div>
              <h2 className="mt-7 font-display text-2xl">Amit te adsz</h2>
              <p className="mt-4 text-sm leading-6 text-muted">
                Portréhoz küldd el az állat fotóit és a nevét. Díjhoz írd meg
                az alkalmat, a darabszámot és a helyezéseket. Ha van logód,
                küldd el azt is.
              </p>
            </article>
            <article className="rounded-sm border border-line bg-panel p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-3">
                <div className="glow-frame relative aspect-[3/4] overflow-hidden rounded-sm bg-[#100f0d]">
                  <Image
                    src="/munkak/folyamat/samu-szobor.jpg"
                    alt="Samu kész kisplasztika"
                    fill
                    className="object-contain p-2"
                    sizes="(min-width: 768px) 18vw, 42vw"
                  />
                </div>
                <div className="glow-frame relative aspect-[3/4] overflow-hidden rounded-sm bg-[#100f0d]">
                  <Image
                    src="/munkak/folyamat/pablo-szobor.jpg"
                    alt="Pablo kész kisplasztika"
                    fill
                    className="object-contain p-2"
                    sizes="(min-width: 768px) 18vw, 42vw"
                  />
                </div>
              </div>
              <h2 className="mt-7 font-display text-2xl">Amit mi készítünk</h2>
              <p className="mt-4 text-sm leading-6 text-muted">
                A fotóból vagy az alkalom motívumából térbeli modellt
                készítünk. A formát {site.tech} technológiával nyomtatjuk,{" "}
                {site.materials} anyagból, és kialakítjuk a felületét. A
                tárgyhoz talp vagy keret készül.
              </p>
            </article>
          </div>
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
                    alt="Samu szobra az igazi uszkár mellett"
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
                  alt="Samu uszkár kisplasztika, a név a talpon"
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
                A te kutyád. Fix méret. Fix ár.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                Személyes kisplasztika a fotóid alapján. A név a talpon. Az ár
                a szobron — három méret, egy lista. Keretes portré és díjsorozat
                külön ajánlat.
              </p>
              <p className="mt-6 text-xs leading-5 text-muted">
                Az ár a személyes állatszoborra vonatkozik. Szállítás és
                különleges utómunka az ajánlatban.
              </p>
              <Link
                href="/kapcsolat?tema=portre"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink hover:bg-accent-soft"
              >
                Szobrot kérek
              </Link>
            </div>
          </div>
        </Container>
      </section>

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
                Öt lépés. Egy műhely.
              </h2>
            </div>
            <ol className="lg:col-span-8">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-4 border-t border-line py-7 sm:grid-cols-12"
                >
                  <p className="font-mono text-[11px] tracking-[0.2em] text-accent sm:col-span-2">
                    0{index + 1}
                  </p>
                  <h3 className="font-display text-2xl sm:col-span-3">{step.title}</h3>
                  <p className="text-sm leading-6 text-muted sm:col-span-7">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            04 — Két ajtó
          </p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2">
            <article className="bg-panel p-8 sm:p-10">
              <h2 className="font-display text-3xl">A te állatod</h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted">
                A kutyád vagy a macskád felismerhető vonásai kerülnek a
                tárgyra. A neve is rajta van. Keretes domborműként vagy
                kisplasztikaként készül. Samu az élő kutya mellett látható.
              </p>
              <Link
                href="/kapcsolat?tema=portre"
                className="mt-8 inline-flex text-sm text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft"
              >
                Mutasd a kutyádat
              </Link>
            </article>
            <article className="bg-panel p-8 sm:p-10">
              <h2 className="font-display text-3xl">Az alkalom díja</h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted">
                A díj formája is az eseményhez tartozik. Nem csak a felirat
                változik. Egyedi kupa, érem vagy teljes díjsorozat készülhet a
                versenyedhez vagy a céges alkalomhoz.
              </p>
              <Link
                href="/kapcsolat?tema=dij"
                className="mt-8 inline-flex text-sm text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft"
              >
                Díjat kérek egy alkalomra
              </Link>
            </article>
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
              Bemutató elöl, valódi darab mögötte.
            </h2>
            <p className="mt-5 text-sm leading-6 text-muted">
              A kisebb bemutatófotó előtt áll. Mögötte a kézben vagy asztalon
              készült felvétel — így látszik, hogy nyomtatott tárgyról van szó,
              nem csak látványtervről.
            </p>
          </div>

          <WorkList works={works} />
        </Container>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <div className="max-w-2xl">
              <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                06 — A stúdió
              </p>
              <div className="relative mt-6 h-24 w-40 sm:h-28 sm:w-48">
                <Image
                  src="/brand/logo-stack.jpg"
                  alt=""
                  fill
                  className="object-contain object-left mix-blend-lighten"
                  sizes="192px"
                  aria-hidden
                />
              </div>
              <h2 className="mt-6 font-display text-4xl text-balance sm:text-5xl">
                A forma is az alkalomhoz készül.
              </h2>
              <div className="mt-5 max-w-md space-y-4 text-sm leading-6 text-muted sm:text-base">
                <p>
                  A katalóguskupán gyakran csak a gravírozás személyes. A nyers
                  nyomat még nem kész díj. A {site.name} a kettő között
                  dolgozik.
                </p>
                <p>
                  {site.city}. {site.legalForm}. {site.tagline}.{" "}
                  {site.tech} · {site.materials}.
                </p>
              </div>
              <Link
                href="/rolunk"
                className="mt-8 inline-flex text-sm text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft"
              >
                A műhelyről bővebben
              </Link>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
              07 — Kérdések
            </p>
            <h2 className="mt-4 font-display text-4xl">Mielőtt írsz</h2>
          </div>
          <div className="lg:col-span-8">
            {faqs.map((item) => (
              <details key={item.q} className="group border-t border-line py-6 last:border-b">
                <summary className="cursor-pointer list-none font-display text-xl [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-6">
                    {item.q}
                    <span className="text-accent transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-4 max-w-xl text-sm leading-6 text-muted">{item.a}</p>
              </details>
            ))}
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
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/kapcsolat?tema=portre"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink hover:bg-accent-soft"
            >
              Mutasd a kutyádat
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
