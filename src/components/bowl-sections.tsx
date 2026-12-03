import Image from "next/image";
import { Container } from "@/components/container";
import { CtaButton } from "@/components/cta-pair";
import { bowlCopy, bowlPrice, bowls } from "@/lib/site";

const featured = bowls[0];
const alternates = bowls.slice(1);

export function BowlSections() {
  return (
    <>
      <section
        id="talak"
        className="scroll-mt-24 border-t border-line bg-[#0c0b0a]"
      >
        <Container className="py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative mx-auto w-full max-w-[26rem]">
              <div className="absolute top-3 right-3 z-20 hidden w-28 overflow-hidden rounded-sm border border-line bg-[#100f0d] shadow-[0_12px_28px_rgba(0,0,0,0.45)] sm:block">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={bowls[2].src}
                    alt={bowls[2].alt}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <p className="px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                  Másik forma
                </p>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-line bg-[#100f0d]">
                <Image
                  src={featured.src}
                  alt={featured.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(min-width: 1024px) 26rem, 88vw"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-background from-35% via-background/88 to-transparent px-5 pt-20 pb-5 sm:px-6 sm:pb-6">
                  <div className="border-t border-line pt-4">
                    <div className="flex items-baseline justify-between gap-6">
                      <span className="shrink-0 font-display text-xl text-foreground sm:text-2xl">
                        {featured.name}
                      </span>
                      <span className="whitespace-nowrap font-mono text-sm tracking-wide text-accent sm:text-base">
                        {bowlPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                A változat — Etetőtál
              </p>
              <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl lg:text-6xl">
                {bowlCopy.title}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted sm:text-base">
                {bowlCopy.lede}
              </p>
              <p className="mt-6 text-xs leading-5 text-muted">{bowlCopy.note}</p>
              <CtaButton href="/kapcsolat?tema=tal" className="mt-8">
                Ilyen tálat kérek
              </CtaButton>
              <ul className="mt-8 grid grid-cols-3 gap-3">
                {alternates.map((bowl) => (
                  <li key={bowl.id}>
                    <div className="relative aspect-square overflow-hidden rounded-sm border border-line bg-[#100f0d]">
                      <Image
                        src={bowl.src}
                        alt={bowl.alt}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 8rem, 28vw"
                      />
                    </div>
                    <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                      {bowl.name}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="talak-b"
        className="scroll-mt-24 border-t border-line py-20 sm:py-28"
      >
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                B változat — négy forma
              </p>
              <h2 className="mt-4 font-display text-4xl text-balance sm:text-5xl">
                Négy forma, egy ár. A név a tálra kerül.
              </h2>
              <p className="mt-5 text-sm leading-6 text-muted sm:text-base">
                {bowlCopy.lede}
              </p>
            </div>
            <div className="shrink-0">
              <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                Névre szóló tál
              </p>
              <p className="mt-2 font-display text-4xl text-accent sm:text-5xl">
                {bowlPrice}
              </p>
              <CtaButton href="/kapcsolat?tema=tal" className="mt-6">
                Ilyen tálat kérek
              </CtaButton>
            </div>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bowls.map((bowl) => (
              <li key={bowl.id}>
                <article className="overflow-hidden rounded-sm border border-line bg-[#100f0d]">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={bowl.src}
                      alt={bowl.alt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 18rem, (min-width: 640px) 46vw, 92vw"
                    />
                  </div>
                  <div className="border-t border-line px-4 py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl text-foreground">
                        {bowl.name}
                      </h3>
                      <span className="font-mono text-[11px] tracking-wide text-accent">
                        {bowlPrice}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-muted">{bowl.note}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-md text-xs leading-5 text-muted">
            {bowlCopy.note}
          </p>
        </Container>
      </section>
    </>
  );
}
