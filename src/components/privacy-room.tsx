"use client";

import Link from "next/link";
import { HallShell } from "@/components/hall-shell";
import { useLanguage } from "@/components/language";

const COPY = {
  tr: {
    badge: "runeyard.net · Gizlilik, KVKK & Kullanım Koşulları",
    title: "Gizlilik Politikası, KVKK ve Satış Koşulları",
    updated: "Son güncelleme: 29 Aralık 2026",
    sections: [
      {
        heading: "1. Veri Sorumlusu ve Kapsam",
        body: "Bu metin, runeyard.net web sitesi üzerinden sunulan içerik, araç, bülten ve yönlendirmeler kapsamında 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve ilgili mevzuat uyarınca hazırlanmıştır. Veri sorumlusu: Mehmet Akdeniz (runeyard@gmail.com).",
      },
      {
        heading: "2. İşlenen Veriler ve Yerel Depolama (localStorage)",
        body: "Web sitesi ziyaretlerinizde anonim trafik ölçümü için Vercel Analytics kullanılabilir. Dil tercihiniz (TR/EN/SV), Mum Işığı modu, Çalışma Defterim kayıtlarınız ve bülten onay durumunuz yalnızca kendi tarayıcınızın yerel belleğinde (localStorage) tutulur; üçüncü taraflara satılmaz.",
      },
      {
        heading: "3. Bülten ve İletişim Talepleri",
        body: "Kış Odası Bültenine kaydolurken paylaştığınız e-posta adresi (ve isteğe bağlı adınız) yalnızca gökyüzü notları, Akademi dönem duyuruları ve yeni uygulama bilgilendirmeleri göndermek amacıyla işlenir. İstediğiniz zaman runeyard@gmail.com adresine yazarak kaydınızın silinmesini talep edebilirsiniz.",
      },
      {
        heading: "4. Shopier Siparişleri, Dijital Ürünler ve İade",
        body: "RuneYard Atölye’deki ürün ve danışmanlık ödemeleri doğrudan Shopier (3D Secure) altyapısı üzerinden gerçekleştirilir; kredi/banka kartı bilgileriniz runeyard.net sunucularına ulaşmaz. Dijital e-kitaplar (PDF) teslim edildikten sonra doğası gereği iade kapsamı dışındadır; fiziksel ürünler ve danışmanlık randevuları mesafeli satış mevzuatı ile Shopier koşullarına tabidir.",
      },
      {
        heading: "5. Yasal, Kültürel ve Tıbbi Beyan",
        body: "RuneYard’da yer alan tüm rün, astroloji, şamanizm, Kelt, Mezopotamya ve bitki bilgileri yalnızca kültür tarihi, mitoloji, folklor ve etnobotanik araştırma kapsamındadır. Hiçbir içerik tıbbi teşhis veya tedavi (1219 S.K.), psikolojik, hukuki ya da finansal danışmanlık veya kesin gelecek vaadi niteliği taşımaz.",
      },
      {
        heading: "6. KVKK Kapsamındaki Haklarınız",
        body: "6698 sayılı Kanun’un 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme ve itiraz etme haklarına sahipsiniz. Başvurularınızı runeyard@gmail.com adresine iletebilirsiniz.",
      },
    ],
    mobileHeading: "Mobil Uygulama (Rune Yard) Yasal Belgeleri",
    mobileDesc: "Google Play ve App Store üzerinden sunulan Rune Yard mobil uygulamasının çok dilli gizlilik, kullanım şartları (EULA) ve hesap silme sayfalarına aşağıdan ulaşabilirsiniz:",
  },
  en: {
    badge: "runeyard.net · Privacy, GDPR & Terms",
    title: "Privacy Policy, Data Notice & Terms",
    updated: "Last updated: 29 December 2026",
    sections: [
      {
        heading: "1. Data Controller & Scope",
        body: "This notice covers content, interactive tools, newsletter signup, and workshop links provided on runeyard.net. Data controller: Mehmet Akdeniz (runeyard@gmail.com).",
      },
      {
        heading: "2. Analytics & Local Browser Storage",
        body: "Privacy-respecting aggregate traffic statistics may be collected via Vercel Analytics. Language choice, candlelight reading mode, Study Book bookmarks, and newsletter confirmation state are stored locally in your browser (localStorage) and are never sold to third parties.",
      },
      {
        heading: "3. Newsletter & Direct Inquiries",
        body: "Your email address (and optional name) submitted to the Winter Hall dispatch is used solely to share lunar/sky notes, Academy cohorts, and app release updates. You may request removal anytime via runeyard@gmail.com.",
      },
      {
        heading: "4. Shopier Checkout & Digital Goods",
        body: "Orders placed through RuneYard Workshop are processed securely via Shopier (3D Secure). Card details never reach runeyard.net servers. Delivered digital e-books are non-refundable once downloaded; physical goods and consultations follow applicable consumer laws and Shopier policies.",
      },
      {
        heading: "5. Cultural & Non-Medical Notice",
        body: "All rune, astrology, mythology, folklore, and botanical entries on RuneYard are provided solely for cultural-historical, educational, and symbolic reflection. They do not constitute medical, psychological, legal, or financial advice.",
      },
      {
        heading: "6. Your Data Rights",
        body: "Under KVKK (Türkiye Law No. 6698) and GDPR where applicable, you have the right to access, rectify, erase, or object to the processing of your personal data by emailing runeyard@gmail.com.",
      },
    ],
    mobileHeading: "Rune Yard Mobile App Legal Documents",
    mobileDesc: "Dedicated multilingual legal pages for the Rune Yard mobile application on Google Play and the App Store:",
  },
  sv: {
    badge: "runeyard.net · Integritet & Villkor",
    title: "Integritetspolicy, GDPR & Köpvillkor",
    updated: "Senast uppdaterad: 29 december 2026",
    sections: [
      {
        heading: "1. Personuppgiftsansvarig & Omfattning",
        body: "Denna policy gäller webbplatsen runeyard.net, dess interaktiva verktyg, nyhetsbrev och butikslänkar. Personuppgiftsansvarig: Mehmet Akdeniz (runeyard@gmail.com).",
      },
      {
        heading: "2. Statistik & Lokal Lagring",
        body: "Anonym besöksstatistik kan mätas med Vercel Analytics. Språkval, ljusläge, sparade rum i Studieboken och nyhetsbrevsstatus lagras lokalt i din webbläsare (localStorage) och säljs aldrig vidare.",
      },
      {
        heading: "3. Nyhetsbrev & Kontakt",
        body: "E-postadressen du lämnar till Vinterrummets brev används enbart för himmelsnoter, kursstarter och appnyheter. Du kan när som helst begära radering via runeyard@gmail.com.",
      },
      {
        heading: "4. Shopier & Digitala Produkter",
        body: "Betalningar i RuneYard Ateljén hanteras säkert via Shopier (3D Secure). Kortuppgifter når aldrig runeyard.net. Levererade digitala e-böcker omfattas normalt inte av ångerrätt efter nedladdning.",
      },
      {
        heading: "5. Kulturell & Icke-medicinsk Notis",
        body: "Allt innehåll om runor, astrologi, mytologi och örter presenteras uteslutande i kulturhistoriskt och symboliskt syfte och utgör inte medicinsk, juridisk eller ekonomisk rådgivning.",
      },
      {
        heading: "6. Dina Rättigheter",
        body: "Enligt GDPR och KVKK har du rätt att begära tillgång till, rättelse eller radering av dina uppgifter genom att skriva till runeyard@gmail.com.",
      },
    ],
    mobileHeading: "Juridiska Dokument för Mobilappen Rune Yard",
    mobileDesc: "Flerspråkiga villkor och integritetspolicy för mobilappen Rune Yard på Google Play och App Store:",
  },
} as const;

export function PrivacyRoom() {
  const { lang, localizeHref, t } = useLanguage();
  const c = COPY[lang];

  return (
    <HallShell>
      <main id="icerik" className="mx-auto min-h-[72vh] w-full max-w-4xl px-4 py-12 sm:px-8 sm:py-16">
        <p className="text-[10px] tracking-[0.22em] text-amber uppercase">{c.badge}</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-[-0.025em] text-chalk sm:text-5xl">
          {c.title}
        </h1>
        <p className="mt-2 text-xs text-chalk/55">{c.updated}</p>

        <div className="mt-8 space-y-6">
          {c.sections.map((sec) => (
            <section
              key={sec.heading}
              className="card-slate border border-chalk/12 p-5 sm:p-6"
            >
              <h2 className="font-display text-2xl font-medium text-amber">
                {sec.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-chalk/82">{sec.body}</p>
            </section>
          ))}
        </div>

        <section className="mt-10 border border-amber/30 bg-black/40 p-5 sm:p-6">
          <h2 className="font-display text-xl font-medium text-chalk">
            {c.mobileHeading}
          </h2>
          <p className="mt-1.5 text-xs leading-6 text-chalk/72">{c.mobileDesc}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs tracking-[0.12em] uppercase">
            <a
              href="/gizlilik.html"
              className="border border-chalk/25 px-3.5 py-2 text-chalk/85 hover:border-amber hover:text-amber"
            >
              Privacy Policy (App) →
            </a>
            <a
              href="/sartlar.html"
              className="border border-chalk/25 px-3.5 py-2 text-chalk/85 hover:border-amber hover:text-amber"
            >
              Terms / EULA (App) →
            </a>
            <a
              href="/hesap-silme.html"
              className="border border-chalk/25 px-3.5 py-2 text-chalk/85 hover:border-amber hover:text-amber"
            >
              Delete Account (App) →
            </a>
          </div>
        </section>

        <div className="mt-8">
          <Link
            href={localizeHref("/")}
            className="inline-block border border-chalk/25 px-5 py-2.5 font-display text-xs tracking-[0.16em] text-chalk/80 uppercase hover:border-amber hover:text-amber"
          >
            {t.back}
          </Link>
        </div>
      </main>
    </HallShell>
  );
}
