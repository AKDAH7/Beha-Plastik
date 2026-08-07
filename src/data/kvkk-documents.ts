// KVKK (Turkish Personal Data Protection Law, no. 6698) disclosure texts and
// forms. Document titles are the official Turkish legal names — the source
// documents are Turkish-only, so names aren't translated (see kvkk page).
export interface KvkkDocument {
  id: string;
  name: string;
  href: string;
}

export const KVKK_DOCUMENTS: KvkkDocument[] = [
  { id: "ziyaretci", name: "İnternet Sitesi Ziyaretçisi Aydınlatma Metni", href: "http://behaplastik.com/uploads/kvkk/beha_kvkk_intaydinlatmametni.pdf" },
  { id: "musteri", name: "Müşteri Aydınlatma Metni", href: "http://behaplastik.com/uploads/kvkk/beha_kvkk_musaydinlatmametni.pdf" },
  { id: "tedarikci", name: "Tedarikçi Aydınlatma Metni", href: "http://behaplastik.com/uploads/kvkk/beha_kvkk_tedaydinlatmametni.pdf" },
  { id: "cagri-bandi", name: "Çağrı Bandı Ziyaretçileri Aydınlatma Metni", href: "http://behaplastik.com/uploads/kvkk/beha_kvkk_cagbaydinlatmametni.pdf" },
  { id: "eposta", name: "E-Posta Aydınlatma Metni", href: "http://behaplastik.com/uploads/kvkk/beha_kvkk_epostaaydinlatmametni.pdf" },
  { id: "basvuru-formu", name: "KVKK Başvuru Formu", href: "http://behaplastik.com/uploads/kvkk/beha_kvkk_basvuruformu.pdf" },
  { id: "veri-saklama-imha", name: "Veri Saklama İmha Formu", href: "http://behaplastik.com/uploads/kvkk/beha_kvkk_verisaklamaimha.pdf" },
  { id: "kamera-izleme", name: "Video Kamera İzleme Politikası", href: "http://behaplastik.com/uploads/kvkk/beha_kvkk_kameraizlemepol.pdf" },
];
