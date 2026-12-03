export const site = {
  name: "Personal Awards Studio",
  shortName: "PAS",
  legalForm: "Egyéni vállalkozó",
  tagline:
    "Kutyaszobor, keretes állatportré, egyedi kupa és érem",
  footerTagline:
    "Kutyaszobor, keretes állatportré, egyedi kupa és érem. Saját műhely, Budapest",
  heroLede:
    "Kutyaszobor a fotóid alapján, névvel — vagy egyedi kupa és érem az alkalomhoz. Budapesti műhelyünkből.",
  serviceScope:
    "kutyaszobrok, keretes állatportrék, egyedi kupák, érmek és díjsorozatok",
  metaTitle: "Kutyaszobor, egyedi kupa és érem | Personal Awards Studio",
  description:
    "Kutyaszobor a fotóidból, névvel, 9 990 Ft-tól. Egyedi kupa, érem és díjsorozat versenyre vagy céges alkalomra. Budapesti műhely.",
  ogTitle: "Kutyaszobor névvel és egyedi díj az alkalomhoz",
  ogDescription:
    "Állatportré a kutyádról vagy macskádról. Egyedi kupa, érem és díjsorozat helyezésekkel, logóval. Budapesti műhely.",
  // Végleges domain helyőrző: amíg nincs saját domain, a Vercel production URL.
  url: "https://personal-award-studio.vercel.app",
  email: "personalawardsstudio@gmail.com",
  phone: "+36 30 459 1699",
  phoneHref: "tel:+36304591699",
  city: "Budapest",
  tech: "FDM",
  materials: "PLA, PETG, ABS",
  socials: [
    {
      label: "Instagram",
      handle: "@personalawardsstudio",
      href: "https://www.instagram.com/personalawardsstudio/",
    },
  ],
} as const;

export const sculpturePrices = [
  { size: "15 cm", price: "9 990 Ft" },
  { size: "20 cm", price: "12 990 Ft" },
  { size: "25 cm", price: "15 990 Ft" },
] as const;

export const bowlPrice = "10 990 Ft";

export const bowls = [
  {
    id: "bordas-feher",
    name: "Bordás talp",
    note: "Fehér palást, fekete bordás talp, a név nagybetűvel.",
    src: "/munkak/talak/bordas-feher.jpg",
    alt: "Fehér etetőtál fekete bordás talppal, PABLO névvel a paláston, rozsdamentes betéttel",
  },
  {
    id: "gyurus",
    name: "Gyűrűs felület",
    note: "Három gyűrű, ovális táblán írott név.",
    src: "/munkak/talak/gyurus.jpg",
    alt: "Fehér, gyűrűs etetőtál ovális Pablo névtáblával és rozsdamentes betéttel",
  },
  {
    id: "fa-tabla",
    name: "Fa névtábla",
    note: "Zsályazöld test, a név fa betéten.",
    src: "/munkak/talak/fa-tabla.jpg",
    alt: "Zsályazöld etetőtál fa Pablo névtáblával és rozsdamentes betéttel",
  },
  {
    id: "hullamos",
    name: "Hullámos perem",
    note: "Homokszínű palást, fekete bordás talp, írott név.",
    src: "/munkak/talak/hullamos.jpg",
    alt: "Homokszínű etetőtál hullámos peremmel, fekete bordás talppal és Pablo névvel",
  },
] as const;

export const bowlCopy = {
  title: "Névre szóló etetőtál. Rozsdamentes betéttel.",
  lede: "A tál a kedvenced nevével készül, rozsdamentes belsővel. A képeken Pablo neve áll — a tiédre a kutya vagy a macska saját neve kerül. Négy forma közül lehet választani: bordás talp, gyűrűs felület, fa névtábla vagy hullámos perem.",
  note: "Az ár egyelőre egységes. A név a tál része. A szállítás módját az ajánlatban írjuk meg.",
} as const;

export const nav = [
  { href: "/#munkak", label: "Munkák" },
  { href: "/#szobrok", label: "Kutyaszobor" },
  { href: "/#talak", label: "Etetőtál" },
  { href: "/#folyamat", label: "Folyamat" },
  { href: "/rolunk", label: "Rólunk" },
  { href: "/kapcsolat", label: "Kapcsolat" },
] as const;

export const legalNav = [
  { href: "/aszf", label: "ÁSZF" },
  { href: "/adatkezeles", label: "Adatkezelés" },
] as const;

export const inquiryTypes = [
  "Állatportré",
  "Etetőtál",
  "Díj vagy érem",
  "Sorozat",
  "Saját fájl",
] as const;

export type InquiryType = (typeof inquiryTypes)[number];

export function inquiryFromTopic(topic: string | undefined): InquiryType {
  if (topic === "dij") return "Díj vagy érem";
  if (topic === "sorozat") return "Sorozat";
  if (topic === "fajl") return "Saját fájl";
  if (topic === "tal") return "Etetőtál";
  return "Állatportré";
}

export const homeFaqs = [
  {
    q: "Hogyan készül a kutyaszobor fotó alapján?",
    a: "Csak küldj néhány éles fotót, amelyeken jól látszik kedvenced arca és jellegzetes testtartása, illetve írd meg a nevét. Ezek alapján megalkotjuk a digitális 3D modellt, amit még a gyártás előtt megmutatunk neked – nyomtatni csak akkor kezdünk, ha már elégedett vagy vele. (Ha kevés fotód van, előre átbeszéljük, mit tudunk kihozni belőle.)",
  },
  {
    q: "Mennyibe kerül egy kutyaszobor?",
    a: "Három fix méretár közül választhatsz: 15 cm 9 990 Ft, 20 cm 12 990 Ft, 25 cm 15 990 Ft. A keretes portrék és a díjsorozatok árát az ajánlatban írjuk meg, a szállítással együtt.",
  },
  {
    q: "Macskáról is készülhet állatportré?",
    a: "Igen, szívesen. A kutyád vagy a macskád felismerhető vonásai kerülnek a tárgyra, a nevével együtt – keretes domborműként vagy kis szoborként, ahogy jobban illik hozzátok.",
  },
  {
    q: "Mi a különbség a keretes dombormű és a szobor között?",
    a: "A dombormű falra vagy polcra való keretben áll, mint ZARA portréja. A szobor talapzaton áll, a név a talpon – mint Samu uszkár szobra, akit az igazi Samu mellett is láthatsz a munkáink között.",
  },
  {
    q: "Mi történik, ha nem ismerek rá?",
    a: "A szobrokkal nem fotórealisztikus másolatot, hanem kedvenced felismerhető, szerethető karakterét adjuk vissza. A nyomtatás előtt mindig látod a látványtervet: ha bármelyik vonásán változtatnál, csak jelezd, és finomítunk rajta az ajánlatban rögzített körök keretében.",
  },
  {
    q: "Készülhet egyedi kupa vagy díjsorozat horgászversenyre?",
    a: "Igen. A III. Fehérpart kupa pontyszobrai például közös formát kaptak, eltérő színnel és helyezéssel – a sorozat így összetartozik, a feliratok mégis különbözhetnek.",
  },
  {
    q: "Rákerülhet a logónk és a helyezés az éremre vagy a kupára?",
    a: "Természetesen! Küldd el az egyesület vagy a cég logóját és a pontos feliratokat (helyezések, dátum, név), mi pedig beleszerkesztjük a díj formájába. Az ajánlatban azt is megírjuk, milyen fájlformátumban ideális elküldeni a grafikát.",
  },
  {
    q: "Céges alkalomra is készül egyedi díj?",
    a: "Igen, szívesen tervezünk egyedi díjakat céges díjátadókra vagy évzárókra is. Írd meg az alkalmat, a várható darabszámot és a díjazottak nevét – nálunk nemcsak a felirat, hanem maga a díj formája is az eseményhez készül.",
  },
  {
    q: "Mikorra készül el, és hogyan jut el hozzám?",
    a: "A határidőt és az átadás vagy szállítás módját az ajánlatban rögzítjük, az alkalomhoz igazítva.",
  },
] as const;
