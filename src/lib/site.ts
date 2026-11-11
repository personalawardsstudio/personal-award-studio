export const site = {
  name: "Personal Awards Studio",
  shortName: "PAS",
  legalForm: "Egyéni vállalkozó",
  tagline: "Egyéni díjak, szobrok, díszek, ajándéktárgyak, használati tárgyak",
  metaTitle: "Personal Awards Studio | Egyéni díjak és szobrok",
  description:
    "Egyéni díjak, szobrok, díszek, ajándéktárgyak és használati tárgyak. Budapest · FDM technológia · PLA, PETG, ABS.",
  url: "https://personalaward.studio",
  email: "personalawardsstudio@gmail.com",
  phone: "+36 30 459 1699",
  phoneHref: "tel:+36304591699",
  city: "Budapest",
  tech: "FDM",
  materials: "PLA, PETG, ABS",
} as const;

export const sculpturePrices = [
  { size: "15 cm", price: "9 990 Ft" },
  { size: "20 cm", price: "12 990 Ft" },
  { size: "25 cm", price: "15 990 Ft" },
] as const;

export const nav = [
  { href: "/#munkak", label: "Munkák" },
  { href: "/#szobrok", label: "Szobrok" },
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
  "Díj vagy érem",
  "Sorozat",
  "Saját fájl",
] as const;

export type InquiryType = (typeof inquiryTypes)[number];

export function inquiryFromTopic(topic: string | undefined): InquiryType {
  if (topic === "dij") return "Díj vagy érem";
  if (topic === "sorozat") return "Sorozat";
  if (topic === "fajl") return "Saját fájl";
  return "Állatportré";
}
