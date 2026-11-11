import { Container } from "@/components/container";

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="border-b border-line pt-28 pb-16 sm:pt-36 sm:pb-20">
      <Container>
        <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.12] text-balance sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
          {lede}
        </p>
      </Container>
    </section>
  );
}
