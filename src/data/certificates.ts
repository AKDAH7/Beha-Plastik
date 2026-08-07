// Certificate names are technical/standard designations (ISO, TSE, SGS...)
// and don't need translation — only the page title/subtitle (in
// messages/*.json under `certificates`) are localized.
export interface Certificate {
  id: string;
  name: string;
  href: string;
  type: "image" | "pdf";
}

export const CERTIFICATES: Certificate[] = [
  { id: "tse-1", name: "TSE 1", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/BEHA-TSE1-2022.jpg", type: "image" },
  { id: "tse-2", name: "TSE 2", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/BEHA-TSE2-2022.jpg", type: "image" },
  { id: "iso-10002-tr", name: "ISO 10002 TR", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/TR/BEHA-ISO-10002-2022-TR.jpg", type: "image" },
  { id: "iso-14001-tr", name: "ISO 14001 TR", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/TR/BEHA-ISO-14001-2022-TR.jpg", type: "image" },
  { id: "iso-45001-tr", name: "ISO 45001 TR", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/TR/BEHA-ISO-45001-2022-TR.jpg", type: "image" },
  { id: "sgs-ukas-tr", name: "SGS UKAS TR", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/TR/BEHA-ISO9001-2015-UKAS-TR.pdf", type: "pdf" },
  { id: "sgs-turkak-tr", name: "SGS TURKAK TR", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/TR/BEHA-SGS-TURKAK-2022-TR.jpg", type: "image" },
  { id: "ispa", name: "ISPA", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/BEHA-ISPA2023.pdf", type: "pdf" },
  { id: "ibia", name: "IBIA", href: "http://behaplastik.com/uploads/sertifikalar/BELGELER/BEHA-IBIA.pdf", type: "pdf" },
];
