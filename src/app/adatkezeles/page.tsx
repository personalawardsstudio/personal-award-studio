import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Adatkezelési tájékoztató",
  description:
    "Hogyan kezeli a Personal Awards Studio az ajánlatkéréskor megadott adataidat: cél, jogalap, tárolási idő és a jogaid.",
  alternates: { canonical: "/adatkezeles" },
};

const sections = [
  {
    title: "1. Adatkezelő",
    body: [
      `Az adatkezelő a ${site.name}, ${site.legalForm.toLowerCase()}, ${site.city}. Elérhetőség: ${site.email}, ${site.phone}.`,
    ],
  },
  {
    title: "2. Milyen adatot kezelünk",
    body: [
      "Kapcsolatfelvételkor: név, e-mail, telefonszám, a projekt típusa, darabszám, üzenet, valamint az e-mailben esetlegesen csatolt logó vagy referencia.",
      "Szerződéskötéskor: számlázási adatok, szállítási cím. A weboldal alap működéséhez szükséges technikai naplóadatokat a tárhelyszolgáltató kezelheti.",
    ],
  },
  {
    title: "3. Cél és jogalap",
    body: [
      "Ajánlatkérés megválaszolása: GDPR 6. cikk (1) b) — szerződés megkötését megelőző lépések a kérésedre.",
      "Szerződés teljesítése, számlázás: GDPR 6. cikk (1) b) és c) (jogi kötelezettség).",
      "Ha hírlevelet később indítanánk, arra külön hozzájárulást kérünk. Jelenleg nem küldünk marketinglevelet.",
    ],
  },
  {
    title: "4. Tárolás ideje",
    body: [
      "Ajánlatkérés, amelyből nem lesz szerződés: a válaszadást követő 12 hónap, utána törlés, hacsak újabb egyeztetés nem indokolja a megtartást.",
      "Szerződéses és számviteli adatok: a számviteli törvény szerinti megőrzési idő.",
    ],
  },
  {
    title: "5. Adattovábbítás",
    body: [
      "Az ajánlatkérés kézbesítéséhez a Resend (Resend, Inc., Egyesült Államok) szolgáltatását használjuk. A levél a műhely postafiókjába érkezik; a Resend a kézbesítéshez kezeli a nevet, az e-mail címet és az üzenetet. Szállításnál a futárszolgálat a kézbesítéshez szükséges adatokat kapja.",
      "Nem értékesítünk személyes adatot. A weboldal tárhelye a Vercel (Vercel Inc.). A Resend és a Vercel az Egyesült Államokban működik, és a saját adatfeldolgozói szerződésük szerint kezelik a hozzájuk jutó adatokat.",
    ],
  },
  {
    title: "6. Cookie-k",
    body: [
      "A weboldal jelen formájában nem használ marketing- vagy analitikai sütiket. A működéshez szükséges, munkamenet jellegű technikai adatok a böngészőben keletkezhetnek.",
    ],
  },
  {
    title: "7. Jogaid",
    body: [
      "Hozzáférést, helyesbítést, törlést, korlátozást, adathordozást kérhetsz, és tiltakozhatsz az adatkezelés ellen, ha a jogalap ezt lehetővé teszi. Kérelmedet a fenti e-mail címen fogadjuk.",
      "Panasszal a Nemzeti Adatvédelmi és Információszabadság Hatósághoz fordulhatsz: 1055 Budapest, Falk Miksa utca 9–11., ugyfelszolgalat@naih.hu, naih.hu.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Adatkezelés"
        title="Adatkezelési tájékoztató"
        lede="Röviden: az űrlapon megadott adatot ajánlatadáshoz és a szerződés teljesítéséhez használjuk. Nem építünk belőle listát."
      />
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl space-y-12">
          {sections.map((section) => (
            <article key={section.title}>
              <h2 className="font-display text-2xl">{section.title}</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-muted">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
          <p className="text-xs text-muted">
            Utolsó frissítés: 2026. december 3. · {site.name}
          </p>
        </Container>
      </section>
    </main>
  );
}
