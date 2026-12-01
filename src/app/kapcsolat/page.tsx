import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { SocialLinks } from "@/components/social-links";
import { inquiryFromTopic, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kapcsolat, ajánlatkérés",
  description:
    "Kérj ajánlatot kutyaszoborra, keretes állatportréra vagy egyedi kupára, éremre. Írd meg az állat nevét vagy az alkalmat, és küldd a fotókat.",
  alternates: { canonical: "/kapcsolat" },
};

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ tema?: string | string[] }>;
}) {
  return (
    <main>
      <PageIntro
        eyebrow="Kapcsolat"
        title="Kérj ajánlatot portréra vagy díjra"
        lede="Portréhoz írd meg a kutyád vagy macskád nevét, és csatold a fotókat. Díjhoz az alkalmat, a darabszámot és a helyezéseket. Budapest."
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <dl className="space-y-8">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  E-mail
                </dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all text-foreground hover:text-accent"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  Telefon
                </dt>
                <dd className="mt-2">
                  <a
                    href={site.phoneHref}
                    className="text-foreground hover:text-accent"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  Műhely
                </dt>
                <dd className="mt-2 text-foreground">{site.city}</dd>
                <dd className="mt-1 text-sm text-muted">{site.legalForm}</dd>
                <dd className="mt-1 text-sm text-muted">
                  {site.tech} · {site.materials}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  Instagram
                </dt>
                <dd className="mt-3">
                  <SocialLinks showHandle />
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-8">
            <Suspense fallback={<ContactForm />}>
              <TopicForm searchParams={searchParams} />
            </Suspense>
            <p className="mt-6 text-sm text-muted">
              Az adataid kezeléséről az{" "}
              <Link
                href="/adatkezeles"
                className="text-foreground underline decoration-line-strong underline-offset-4 hover:text-accent-soft"
              >
                adatkezelési tájékoztatóban
              </Link>{" "}
              olvashatsz.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}

async function TopicForm({
  searchParams,
}: {
  searchParams: Promise<{ tema?: string | string[] }>;
}) {
  const params = await searchParams;
  const topic = Array.isArray(params.tema) ? params.tema[0] : params.tema;
  return <ContactForm initialType={inquiryFromTopic(topic)} />;
}
