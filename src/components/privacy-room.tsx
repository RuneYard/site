"use client";

import Link from "next/link";
import { HallShell } from "@/components/hall-shell";
import { useLanguage } from "@/components/language";

const COPY = {
  tr: {
    badge: "runeyard.net · Gizlilik, KVKK & Kullanım Koşulları",
    title: "Gizlilik Politikası, KVKK ve Satış Koşulları",
    updated: "Son güncelleme: 30 Aralık 2026",
    sections: [
      {
        heading: "1. Veri Sorumlusu ve Kapsam",
        body: "Bu metin, runeyard.net web sitesi üzerinden sunulan içerik, araç, üyelik ve Bulut Çalışma Defteri (runeyard.net/hesap), bülten ve atölye yönlendirmeleri kapsamında 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve ilgili mevzuat uyarınca hazırlanmıştır. Veri sorumlusu: Mehmet Akdeniz (runeyard@gmail.com).",
      },
      {
        heading: "2. İşlenen Veriler, Çerezler ve Bulut Eşitleme",
        body: "Ziyaretçi kullanımında anonim trafik ölçümü için Vercel Analytics kullanılabilir; dil tercihiniz (TR/EN/SV), Mum Işığı modu ve giriş yapmadan eklediğiniz Çalışma Defterim kayıtları yalnızca tarayıcınızın yerel belleğinde (localStorage) tutulur. Üyelik oluşturup runeyard.net/hesap üzerinden giriş yaptığınızda ise e-posta/şifre, Google ile Giriş veya Apple ile Giriş kimlik doğrulaması Google Firebase Authentication tarafından sağlanır; isteğe bağlı ad, doğum tarihi, eşitlenen Çalışma Defteri kayıtlarınız ve bülten tercihleriniz Google Cloud Firestore üzerinde yalnızca Rune Yard mobil uygulamasıyla ortak olarak saklanır. Oturumunuzu güvenli biçimde açık tutmak için yalnızca zorunlu HttpOnly oturum çerezi (ry_session) kullanılır. Verileriniz üçüncü taraflara satılmaz.",
      },
      {
        heading: "3. Bülten, Hesap E-postaları ve İletişim Talepleri",
        body: "Kış Odası Bültenine kaydolurken veya hesabınızda seçtiğiniz e-posta adresi ve tercihler yalnızca gökyüzü notları, Akademi dönem duyuruları ve yeni uygulama bilgilendirmeleri göndermek amacıyla işlenir; tercihlerinizi istediğiniz zaman runeyard.net/hesap üzerinden güncelleyebilir veya runeyard@gmail.com adresine yazarak kaydınızın silinmesini isteyebilirsiniz. Üyelikle ilgili doğrulama, şifre sıfırlama ve hoş geldiniz gibi işlemsel e-postalar Firebase ve Resend altyapısıyla gönderilir.",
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
        heading: "6. KVKK Kapsamındaki Haklarınız ve Hesap Silme",
        body: "6698 sayılı Kanun’un 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme ve itiraz etme haklarına sahipsiniz. Üyeler, ortak Firebase hesabını ve bulut profilini doğrudan runeyard.net/hesap sayfasındaki Güvenlik & Hesabı Silme bölümünden (şifre veya Google/Apple doğrulamasıyla) kalıcı olarak silebilir ya da runeyard@gmail.com adresine başvurabilir. Rune Yard mobil uygulamasında aktif bir VIP aboneliğiniz varsa ayrıca Google Play veya App Store üzerinden iptal edilmelidir.",
      },
    ],
    mobileHeading: "Mobil Uygulama (Rune Yard) Yasal Belgeleri",
    mobileDesc: "Google Play ve App Store üzerinden sunulan Rune Yard mobil uygulamasının çok dilli gizlilik, kullanım şartları (EULA) ve hesap silme sayfalarına aşağıdan ulaşabilirsiniz:",
  },
  en: {
    badge: "runeyard.net · Privacy, GDPR & Terms",
    title: "Privacy Policy, Data Notice & Terms",
    updated: "Last updated: 30 December 2026",
    sections: [
      {
        heading: "1. Data Controller & Scope",
        body: "This notice covers content, interactive tools, member accounts and the Cloud Study Book (runeyard.net/hesap), newsletter signup, and workshop links provided on runeyard.net. Data controller: Mehmet Akdeniz (runeyard@gmail.com).",
      },
      {
        heading: "2. Processed Data, Cookies & Cloud Sync",
        body: "For guest visits, privacy-respecting aggregate traffic statistics may be collected via Vercel Analytics, while language choice, candlelight reading mode, and guest Study Book bookmarks stay locally in your browser (localStorage). When you sign in at runeyard.net/hesap, email/password, Google Sign-In, or Apple Sign-In is handled by Google Firebase Authentication; your optional name, birth date, synced Study Book, and dispatch preferences are stored in Google Cloud Firestore shared exclusively with the Rune Yard mobile app. A single essential HttpOnly session cookie (ry_session) is used strictly to keep you signed in. Your data is never sold to third parties.",
      },
      {
        heading: "3. Newsletter, Account Emails & Inquiries",
        body: "Your email address and dispatch preferences submitted to the Winter Hall newsletter are used solely to share lunar/sky notes, Academy cohorts, and app updates. You can update preferences anytime in runeyard.net/hesap or request removal via runeyard@gmail.com. Transactional account emails (verification, password reset, welcome) are delivered via Firebase and Resend.",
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
        heading: "6. Your Data Rights & Account Deletion",
        body: "Under KVKK (Türkiye Law No. 6698) and GDPR where applicable, you have the right to access, rectify, erase, or object to the processing of your personal data. Members can permanently delete their shared Firebase account and cloud profile directly on runeyard.net/hesap (with password or Google/Apple re-verification) or by emailing runeyard@gmail.com. Any active VIP subscription on the Rune Yard mobile app must be cancelled separately in Google Play or the App Store.",
      },
    ],
    mobileHeading: "Rune Yard Mobile App Legal Documents",
    mobileDesc: "Dedicated multilingual legal pages for the Rune Yard mobile application on Google Play and the App Store:",
  },
  sv: {
    badge: "runeyard.net · Integritet & Villkor",
    title: "Integritetspolicy, GDPR & Köpvillkor",
    updated: "Senast uppdaterad: 30 december 2026",
    sections: [
      {
        heading: "1. Personuppgiftsansvarig & Omfattning",
        body: "Denna policy gäller webbplatsen runeyard.net, dess interaktiva verktyg, medlemskonton och Molnstudieboken (runeyard.net/hesap), nyhetsbrev och butikslänkar. Personuppgiftsansvarig: Mehmet Akdeniz (runeyard@gmail.com).",
      },
      {
        heading: "2. Behandlade Data, Cookies & Molnsynk",
        body: "För besökare kan anonym statistik mätas med Vercel Analytics, medan språkval, ljusläge och gästers bokmärken lagras lokalt i webbläsaren (localStorage). När du loggar in på runeyard.net/hesap hanteras inloggning med e-post/lösenord, Google eller Apple av Google Firebase Authentication. Valfritt namn, födelsedatum, synkad Studiebok och nyhetsbrevsval lagras i Google Cloud Firestore som delas enbart med mobilappen Rune Yard. En enda nödvändig HttpOnly-cookie (ry_session) används för att hålla sessionen aktiv. Uppgifter säljs aldrig vidare.",
      },
      {
        heading: "3. Nyhetsbrev, Kontomail & Kontakt",
        body: "E-postadressen och valen för Vinterrummets brev används enbart för himmelsnoter, kursstarter och appnyheter. Du kan ändra valen när som helst på runeyard.net/hesap eller begära radering via runeyard@gmail.com. Transaktionsmail (verifiering, lösenordsåterställning, välkomstbrev) skickas via Firebase och Resend.",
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
        heading: "6. Dina Rättigheter & Kontoradering",
        body: "Enligt GDPR och KVKK har du rätt att begära tillgång till, rättelse eller radering av dina uppgifter. Som medlem kan du radera ditt delade Firebase-konto och din molnprofil direkt på runeyard.net/hesap (med lösenord eller Google/Apple-verifiering) eller skriva till runeyard@gmail.com. En aktiv VIP-prenumeration i mobilappen Rune Yard måste avslutas separat i Google Play eller App Store.",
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
