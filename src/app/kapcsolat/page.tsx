import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { inquiryFromTopic, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description: `Írj a ${site.name} műhelynek. ${site.tagline}. ${site.city}.`,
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
        title="Írj a műhelynek."
        lede={`${site.tagline}. ${site.city}.`}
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
                  <a href={site.phoneHref} className="text-foreground hover:text-accent">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  Műhely
                </dt>
                <dd className="mt-2 text-foreground">{site.city}</dd>
                <dd className="mt-1 text-sm text-muted">
                  {site.legalForm}
                </dd>
                <dd className="mt-1 text-sm text-muted">
                  {site.tech} · {site.materials}
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-8">
            <Suspense fallback={<ContactForm />}>
              <TopicForm searchParams={searchParams} />
            </Suspense>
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
