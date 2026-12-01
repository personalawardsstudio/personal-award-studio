"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

type Work = {
  title: string;
  meta: string;
  note: string;
  show: { src: string; alt: string; label?: string };
  proof: { src: string; alt: string; label?: string };
};

function workCta(title: string) {
  const award =
    /kupa|érem|trófea|díjsorozat|padel/i.test(title);
  return award
    ? { href: "/kapcsolat?tema=dij", label: "Ilyen díjat kérek" }
    : { href: "/kapcsolat?tema=portre", label: "Ilyet kérek" };
}

const featuredTitles = new Set([
  "ZARA – egyedi dombormű francia bulldogról, fekete keretben",
  "III. Fehérpart kupa – egyedi ponty díjsorozat horgászversenyre",
]);

function WorkPiece({ work, index }: { work: Work; index: number }) {
  const flip = index % 2 === 1;
  const cta = workCta(work.title);

  return (
    <article className="grid items-center gap-10 border-t border-line pt-12 lg:grid-cols-12 lg:gap-12">
      <div
        className={`relative mx-auto h-[22rem] w-full max-w-[22rem] sm:h-[24rem] sm:max-w-[24rem] lg:col-span-6 lg:mx-0 lg:max-w-none ${
          flip ? "lg:order-2" : ""
        }`}
      >
        <div
          className={`absolute top-0 h-[78%] w-[62%] overflow-hidden rounded-sm border border-line bg-[#100f0d] ${
            flip ? "left-0" : "right-0"
          }`}
        >
          <Image
            src={work.proof.src}
            alt={work.proof.alt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 18rem, 55vw"
          />
          <span className="absolute bottom-2 left-2 bg-background/70 px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-foreground/90 uppercase backdrop-blur-sm">
            {work.proof.label ?? "Valódi darab"}
          </span>
        </div>
        <div
          className={`absolute bottom-0 z-10 h-[72%] w-[68%] overflow-hidden rounded-sm border border-line-strong bg-[#100f0d] shadow-[0_18px_40px_rgba(0,0,0,0.45)] ${
            flip ? "right-0" : "left-0"
          }`}
        >
          <Image
            src={work.show.src}
            alt={work.show.alt}
            fill
            className="object-contain p-2.5"
            sizes="(min-width: 1024px) 16rem, 60vw"
          />
          <span className="absolute bottom-2 left-2 bg-background/70 px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-foreground/90 uppercase backdrop-blur-sm">
            {work.show.label ?? "Bemutató"}
          </span>
        </div>
      </div>
      <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
        <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
          {work.meta}
        </p>
        <h3 className="mt-3 font-display text-3xl">{work.title}</h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">{work.note}</p>
        <Link
          href={cta.href}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-line-strong px-5 text-sm text-foreground transition-colors hover:border-accent hover:text-accent-soft"
        >
          {cta.label}
        </Link>
      </div>
    </article>
  );
}

export function WorkList({ works }: { works: Work[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const featured = works.filter((work) => featuredTitles.has(work.title));
  const more = works.filter((work) => !featuredTitles.has(work.title));

  return (
    <>
      <div className="mt-14 space-y-20">
        {featured.map((work, index) => (
          <WorkPiece key={work.title} work={work} index={index} />
        ))}
      </div>

      <div className="mt-16 border-t border-line">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
        >
          <span>
            <span className="font-display text-2xl sm:text-3xl">
              {open ? "Kevesebb munka" : "További munkák"}
            </span>
            <span className="mt-1 block font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
              {more.length} darab
            </span>
          </span>
          <span
            className={`text-3xl leading-none text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              open ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
        <div
          id={panelId}
          className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`space-y-20 pt-2 pb-4 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                open ? "translate-y-0" : "-translate-y-3"
              }`}
            >
              {more.map((work, index) => (
                <WorkPiece
                  key={work.title}
                  work={work}
                  index={index + featured.length}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
