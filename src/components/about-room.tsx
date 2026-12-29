"use client";

import Image from "next/image";
import Link from "next/link";
import { HallShell } from "@/components/hall-shell";
import { useLanguage } from "@/components/language";

const COPY = {
  tr: {
    badge: "runeyard.net · Hakkımda",
    title: "Mehmet Akdeniz",
    subtitle: "Araştırmacı, Eğitmen ve RuneYard’ın Kurucusu",
    bio: [
      "RuneYard, popüler ve yüzeysel yorumlardan uzak durarak kadim sembol sistemlerini birincil kaynaklar, tarih, filoloji ve geleneksel uygulama disipliniyle incelemek amacıyla kurulmuş bir dijital kış odası ve araştırma kütüphanesidir.",
      "Çalışmalarım; 24 Elder Futhark rün sistemi (Kuzey epigrafisi ve Rün Şiirleri), klasik Hellenistik-Pers astroloji geleneği, Altay-Sibirya şamanizmi ve Seidr, Kelt Ogham ağaç alfabesi, Mezopotamya çivi yazılı gök ve ritüel tabletleri ile geleneksel bitki bilgisi (Yeşil Ahit) ekseninde ilerler.",
      "Bugün 220’yi aşkın çalışma odasının açık erişimli arşivinin yanı sıra, canlı Zoom Akademi sınıfları, bireysel astroloji ve sembol danışmanlıkları, el yapımı ritüel atölyesi (Shopier) ve Rune Yard mobil uygulama ekosistemiyle bu birikimi paylaşıyorum.",
    ],
    methodHeading: "Çalışma ve Kaynak Disiplini",
    pillars: [
      {
        glyph: "ᚠ",
        title: "Kuzey & Epigrafi",
        body: "Gotland Kylver Taşı, Vadstena brakteatı, Poetik Edda (Hávamál & Sigrdrífumál) ve tarihsel Rün Şiirleri.",
      },
      {
        glyph: "☉",
        title: "Klasik Gökyüzü",
        body: "Klaudios Batlamyus (Tetrabiblos), Dorotheus, Vettius Valens ve Ebu Ma’şer’in sekt, asalet ve zamanlama doktrini.",
      },
      {
        glyph: "𒀭",
        title: "Mezopotamya Tabletleri",
        body: "MUL.APIN yıldız katalogları, Enûma Eliş, Marduk’un 50 İsmi ve Babil-Sümer arınma metinleri.",
      },
      {
        glyph: "⚝",
        title: "Etnobotanik & Ocak",
        body: "Dioskorides’ten Anadolu ve Kuzey Avrupa kırsal folkloruna uzanan bitkisel ve mevsimsel uygulama hafızası.",
      },
    ],
    linksHeading: "RuneYard Ekosistemi",
    links: [
      { href: "/egitim", label: "Akademi & Canlı Eğitimler", desc: "Zoom üzerinden 4 yapılandırılmış eğitim programı." },
      { href: "/runler", label: "24 Elder Futhark Külliyatı", desc: "İnteraktif çark, Galdr sesleri ve Üç Norn açılımı." },
      { href: "/shop", label: "Atölye & Danışmanlık (Shopier)", desc: "Yeşil Ahit e-Kitap, doğal yağlar, iksirler ve harita okuma." },
      { href: "/uygulamalar", label: "Mobil Uygulamalar", desc: "Rune Yard (iOS & Android) ve yakındaki yeni araçlar." },
    ],
    contactCta: "İletişime Geç →",
  },
  en: {
    badge: "runeyard.net · About",
    title: "Mehmet Akdeniz",
    subtitle: "Researcher, Teacher & Founder of RuneYard",
    bio: [
      "RuneYard is a digital winter hall and research library built to study ancient symbolic systems through primary sources, history, philology, and disciplined traditional practice—away from superficial modern slogans.",
      "My work spans the 24 Elder Futhark runes (epigraphy and the Rune Poems), classical Hellenistic-Persian astrology, Altai-Siberian shamanism and Norse Seidr, the Celtic Ogham tree alphabet, Mesopotamian cuneiform star and ritual tablets, and traditional hearth ethnobotany (The Green Covenant).",
      "Alongside an open-access archive of over 220 study rooms, I share this body of work through live Zoom Academy cohorts, individual astrological consultations, a handcrafted botanical workshop (Shopier), and the Rune Yard mobile app ecosystem.",
    ],
    methodHeading: "Primary-Source Methodology",
    pillars: [
      {
        glyph: "ᚠ",
        title: "Runic Epigraphy",
        body: "The Kylver Stone of Gotland, Vadstena bracteate, Poetic Edda (Hávamál & Sigrdrífumál), and the historic Rune Poems.",
      },
      {
        glyph: "☉",
        title: "Classical Astrology",
        body: "Ptolemy's Tetrabiblos, Dorotheus of Sidon, Vettius Valens, and Abu Ma'shar on sect, dignity, and time-lords.",
      },
      {
        glyph: "𒀭",
        title: "Mesopotamian Tablets",
        body: "The MUL.APIN star catalogues, Enûma Eliš, the 50 Names of Marduk, and Sumerian-Babylonian tablet corpora.",
      },
      {
        glyph: "⚝",
        title: "Ethnobotany & Hearth",
        body: "Botanical and seasonal folk traditions bridging Dioscorides with Anatolian and Northern European hearth lore.",
      },
    ],
    linksHeading: "The RuneYard Ecosystem",
    links: [
      { href: "/egitim", label: "Academy & Live Courses", desc: "Four structured cohorts taught live via Zoom." },
      { href: "/runler", label: "24 Elder Futhark Library", desc: "Interactive wheel, Galdr audio, and Three Norns cast." },
      { href: "/shop", label: "Workshop & Consultations", desc: "The Green Covenant e-Book, botanical oils, and natal readings." },
      { href: "/uygulamalar", label: "Mobile Apps", desc: "Rune Yard (iOS & Android) and upcoming companion apps." },
    ],
    contactCta: "Get in Touch →",
  },
  sv: {
    badge: "runeyard.net · Om",
    title: "Mehmet Akdeniz",
    subtitle: "Forskare, Lärare & Grundare av RuneYard",
    bio: [
      "RuneYard är ett digitalt vinterrum och forskningsbibliotek som studerar forntida symbolsystem utifrån primärkällor, historia, filologi och disciplinerad traditionell praktik.",
      "Mitt arbete omfattar den äldre futharkens 24 runor, klassisk hellenistisk-persisk astrologi, altaisk-sibirisk schamanism och nordisk sejd, keltisk Ogham, mesopotamiska kilskriftstavlor och traditionell örtkunskap (Det Gröna Förbundet).",
      "Vid sidan av ett öppet arkiv med över 220 studierum delar jag denna kunskap genom livekurser på Zoom, individuella konsultationer, en hantverksateljé (Shopier) och mobilappen Rune Yard.",
    ],
    methodHeading: "Källkritisk Metod",
    pillars: [
      {
        glyph: "ᚠ",
        title: "Runepigrafik",
        body: "Kylverstenen på Gotland, Vadstenabrakteaten, Den poetiska Eddan och de historiska rundikterna.",
      },
      {
        glyph: "☉",
        title: "Klassisk Astrologi",
        body: "Ptolemaios (Tetrabiblos), Dorotheus, Vettius Valens och Abu Ma'shar om sekt, värdigheter och tidshärskare.",
      },
      {
        glyph: "𒀭",
        title: "Mesopotamiska Tavlor",
        body: "MUL.APIN-stjärnkatalogerna, Enûma Eliš, Marduks 50 namn och sumerisk-babyloniska texter.",
      },
      {
        glyph: "⚝",
        title: "Etnobotanik & Härd",
        body: "Botaniska och säsongsvisa folktraditioner från Dioskorides till nordisk och anatolisk härdkunskap.",
      },
    ],
    linksHeading: "RuneYard-ekosystemet",
    links: [
      { href: "/egitim", label: "Akademi & Livekurser", desc: "Fyra strukturerade kurser via Zoom." },
      { href: "/runler", label: "24 Runor — Bibliotek", desc: "Interaktivt runhjul, Galdr-ljud och läggningar." },
      { href: "/shop", label: "Ateljé & Konsultationer", desc: "Det Gröna Förbundets e-bok, oljor och konsultationer." },
      { href: "/uygulamalar", label: "Mobilappar", desc: "Rune Yard (iOS & Android) samt kommande appar." },
    ],
    contactCta: "Kontakta Oss →",
  },
} as const;

export function AboutRoom() {
  const { lang, localizeHref, t } = useLanguage();
  const c = COPY[lang];

  return (
    <HallShell>
      <main id="icerik" className="mx-auto min-h-[72vh] w-full max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
        <p className="text-[10px] tracking-[0.22em] text-amber uppercase">{c.badge}</p>

        <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="bronze-frame overflow-hidden bg-ink p-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/portrait/mehmet-sea.jpg"
                  alt="Mehmet Akdeniz"
                  fill
                  priority
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="portrait-grade object-cover object-[center_24%]"
                />
              </div>
            </div>
            <div className="mt-3 bronze-frame overflow-hidden bg-ink p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/portrait/mehmet-torii.jpg"
                  alt="Mehmet Akdeniz — Threshold"
                  fill
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="portrait-grade object-cover object-[center_18%]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-medium tracking-[-0.025em] text-chalk sm:text-6xl">
              {c.title}
            </h1>
            <p className="mt-2 font-display text-xl text-amber/90 italic sm:text-2xl">
              {c.subtitle}
            </p>

            <div className="mt-6 space-y-4 text-base leading-8 text-chalk/85">
              {c.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localizeHref("/iletisim")}
                className="border border-[#e5be73] bg-[#d4a857] px-5 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-[#141a1c] uppercase transition hover:bg-[#e5be73]"
              >
                {c.contactCta}
              </Link>
              <Link
                href={localizeHref("/")}
                className="border border-chalk/25 px-5 py-2.5 font-display text-xs tracking-[0.16em] text-chalk/85 uppercase transition hover:border-amber hover:text-amber"
              >
                {t.back}
              </Link>
            </div>
          </div>
        </div>

        <section className="mt-14 border-t border-chalk/12 pt-10">
          <h2 className="font-display text-xs tracking-[0.22em] text-amber uppercase">
            {c.methodHeading}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.pillars.map((p) => (
              <div key={p.title} className="card-slate border border-chalk/12 p-5">
                <span aria-hidden className="font-display text-3xl text-amber">
                  {p.glyph}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-chalk">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-chalk/72">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 border-t border-chalk/12 pt-10">
          <h2 className="font-display text-xs tracking-[0.22em] text-amber uppercase">
            {c.linksHeading}
          </h2>
          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {c.links.map((item) => (
              <Link
                key={item.href}
                href={localizeHref(item.href)}
                className="card-slate group flex items-center justify-between gap-4 border border-chalk/12 p-5 transition hover:border-amber/50"
              >
                <div>
                  <h3 className="font-display text-2xl font-medium text-chalk group-hover:text-amber">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-chalk/70">{item.desc}</p>
                </div>
                <span aria-hidden className="text-sm text-chalk/45 group-hover:text-amber">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </HallShell>
  );
}
