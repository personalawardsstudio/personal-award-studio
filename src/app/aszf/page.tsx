import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ÁSZF",
  description: `${site.name} általános szerződési feltételei egyedi állatportrék és 3D nyomtatott díjak tervezésére és gyártására.`,
  alternates: { canonical: "/aszf" },
};

const sections = [
  {
    title: "1. Szolgáltató és hatály",
    body: [
      `Ezek az általános szerződési feltételek (ÁSZF) a ${site.name} („Szolgáltató”) egyedi tervezési és 3D nyomtatási szolgáltatásaira vonatkoznak. A Szolgáltató ${site.legalForm.toLowerCase()}, műhelye ${site.city}en van. Elérhetőség: ${site.email}, ${site.phone}.`,
      "Az ÁSZF a weboldalon közzétett, egyedi ajánlat alapján létrejövő megbízásokra érvényes. A megrendelő az ajánlat elfogadásával az ÁSZF-et is elfogadja.",
    ],
  },
  {
    title: "2. A szolgáltatás jellege",
    body: [
      `A Szolgáltató ${site.serviceScope} tervezését és gyártását végzi ${site.tech} technológiával, ${site.materials} anyagból. A termékek jellemzően a megrendelő igénye szerint készülő, egyedi gyártású tárgyak.`,
      "Az egyedi, a megrendelő utasítása szerint előállított termékre a 45/2014. (II. 26.) Korm. rendelet szerinti 14 napos elállási jog nem vonatkozik, ha a gyártás a megrendelő beleegyezésével megkezdődött.",
    ],
  },
  {
    title: "3. Ajánlat és szerződés",
    body: [
      "Az ajánlatkérés nem jelent megrendelést. A szerződés az írásbeli ajánlat megrendelő általi elfogadásával, illetve az előleg beérkezésével jön létre — attól függően, melyik a későbbi.",
      "Az ajánlat a benne megjelölt ideig érvényes. Az ár tartalmazza a tervezést, a gyártást és a megbeszélt utómunkát, ha az ajánlat másként nem rendelkezik. Szállítás, gravírozás-módosítás, extra festés külön tétel lehet.",
    ],
  },
  {
    title: "4. Tervezés, jóváhagyás, gyártás",
    body: [
      "A gyártás a megrendelő írásos (e-mailes) modelljóváhagyása után indul. A jóváhagyott modellhez képest utólagos módosítás új ajánlatot igényelhet, és a határidőt módosíthatja.",
      "A 3D nyomtatás réteges eljárás. Minimális rétegnyom, tűrés és színeltérés — különösen festett vagy fémhatású felületen — a technológia része, nem hibás teljesítés, ha a tárgy rendeltetésszerűen használható.",
    ],
  },
  {
    title: "5. Határidő és átadás",
    body: [
      "A vállalt határidő a jóváhagyástól és az előleg beérkezésétől számít. A Szolgáltató vis maior, alapanyaghiány vagy a megrendelő késedelmes adatszolgáltatása esetén a határidőt arányosan módosíthatja.",
      "Az átadás személyesen Budapesten vagy futárral történik. A kárveszély a tárgy átadásakor, futárnál a feladáskor száll át, ha a felek másként nem állapodnak meg.",
    ],
  },
  {
    title: "6. Fizetés",
    body: [
      "Egyedi munkáknál a Szolgáltató előleget kérhet (jellemzően 50%). A fennmaradó összeg az átadás előtt vagy a számlán szereplő fizetési határidőn belül esedékes.",
      "Késedelmes fizetés esetén a Szolgáltató a Ptk. szerinti késedelmi kamatot számíthat fel, és a tárgy átadását a kiegyenlítésig visszatarthatja.",
    ],
  },
  {
    title: "7. Szellemi tulajdon",
    body: [
      "A Szolgáltató által készített modellek, látványtervek és gyártási fájlok a Szolgáltató szellemi tulajdonában maradnak, amíg a felek írásban másként nem állapodnak meg. A megrendelő a legyártott fizikai tárgyat a megbízás céljára használhatja.",
      "A megrendelő szavatol azért, hogy az átadott logók, nevek és arculati elemek felhasználására jogosult. Jogosulatlan felhasználásból eredő igények a megrendelőt terhelik.",
    ],
  },
  {
    title: "8. Kellékszavatosság",
    body: [
      "A megrendelő a tárgy átvételekor, de legkésőbb 3 munkanapon belül köteles jelezni a nyilvánvaló hibát. Rejtett hiba esetén a Ptk. kellékszavatossági szabályai irányadók.",
      "A Szolgáltató elsősorban javítást vagy cserét vállal. A 3D nyomtatott tárgy nem játék, nem teherhordó szerkezet; rendeltetésellenes használatból eredő törés nem szavatossági hiba.",
    ],
  },
  {
    title: "9. Felelősség",
    body: [
      "A Szolgáltató felelőssége a szerződéses kár vonatkozásában az adott megbízás nettó díjára korlátozódik, kivéve a szándékos vagy súlyosan gondatlan károkozást.",
    ],
  },
  {
    title: "10. Panasz, jogvita",
    body: [
      `Panaszt a ${site.email} címen lehet tenni. Fogyasztói jogvita esetén a megrendelő a lakóhelye szerint illetékes békéltető testülethez fordulhat.`,
      "A szerződésre a magyar jog irányadó. A felek a hatáskörrel és illetékességgel rendelkező magyar bíróságokhoz fordulnak.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="ÁSZF"
        title="Általános szerződési feltételek"
        lede="Egyedi tervezésű, megrendelésre gyártott díjakra. A szöveg sablon: élesítés előtt cégadatokkal és jogi felülvizsgálattal egészítsd ki."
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
            Utolsó frissítés: 2026. november 11. · {site.name}
          </p>
        </Container>
      </section>
    </main>
  );
}
