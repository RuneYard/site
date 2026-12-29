"use client";

import { BookOpen, Flame } from "lucide-react";
import Link from "next/link";
import { AppsHomeStrip } from "@/components/apps-home-strip";
import { BirthSealFinder } from "@/components/birth-seal-finder";
import { HallShell } from "@/components/hall-shell";
import { HearthAsk } from "@/components/hearth-ask";
import { useLanguage } from "@/components/language";
import { NewsletterHearth } from "@/components/newsletter-hearth";
import { SanctumAstrolabe } from "@/components/sanctum-astrolabe";
import { SkyNote } from "@/components/sky-note";

const VALUE_PROP = {
  tr: {
    lead: "24 Elder Futhark rünü, klasik astroloji, Şamanizm, Kelt Ogham, Mezopotamya ve geleneksel bitki külliyatı; canlı Akademi eğitimleri ve el yapımı atölye eserleri tek çatıda.",
    ctaPrimary: "Doğum Mührünü Hesapla",
    ctaSecondary: "Akademi & Eğitimler →",
  },
  en: {
    lead: "24 Elder Futhark runes, classical astrology, Shamanism, Celtic Ogham, Mesopotamian lore, and herbalism—alongside live Academy courses and an artisan workshop.",
    ctaPrimary: "Find Your Birth Seal",
    ctaSecondary: "Academy & Courses →",
  },
  sv: {
    lead: "24 Elder Futhark-runor, klassisk astrologi, schamanism, keltisk Ogham, Mesopotamien och örtkunskap—tillsammans med livekurser och ateljéverk.",
    ctaPrimary: "Beräkna Ditt Födelsesigill",
    ctaSecondary: "Akademi & Kurser →",
  },
} as const;

export function HomeView() {
  const { lang, localizeHref, t } = useLanguage();
  const vp = VALUE_PROP[lang];
  const allDoors = [...t.doors, ...t.traditionDoors];

  return (
    <HallShell>
      <section className="px-4 py-7 sm:px-8 sm:py-10 lg:min-h-[calc(100svh-180px)] lg:py-12">
        <div className="mx-auto grid w-full max-w-[1600px] gap-7 lg:min-h-[calc(100svh-280px)] lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-14">
          <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1">
            <h1 className="font-display text-4xl leading-[0.95] font-medium tracking-[-0.025em] sm:text-7xl">
              Mehmet Akdeniz
            </h1>
            <p className="mt-2 font-display text-xl font-medium tracking-[0.16em] uppercase sm:text-[1.55rem]">
              RuneYard
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed tracking-[0.012em] text-chalk/88 sm:text-lg">
              {t.lines[0]}
              <br />
              {t.lines[1]}
            </p>
            <p className="mt-2.5 max-w-lg text-sm leading-6 text-chalk/68">
              {vp.lead}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="#dogum-muhru"
                className="inline-flex items-center whitespace-nowrap border border-[#e5be73] bg-[#d4a857] px-4 py-2 font-display text-xs font-bold tracking-[0.14em] text-[#141a1c] uppercase transition hover:bg-[#e5be73]"
              >
                {vp.ctaPrimary}
              </a>
              <Link
                href={localizeHref("/egitim")}
                className="inline-flex items-center whitespace-nowrap border border-chalk/25 bg-black/35 px-4 py-2 font-display text-xs tracking-[0.14em] text-chalk/88 uppercase transition hover:border-amber hover:text-amber"
              >
                {vp.ctaSecondary}
              </Link>
            </div>
            <SkyNote />
          </div>

          <div className="order-2 min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:h-full">
            <SanctumAstrolabe />
          </div>

          <section
            id="ocak"
            className="relative order-3 min-w-0 lg:col-start-1 lg:row-start-2 lg:self-end"
          >
            <HearthAsk />
          </section>
        </div>
      </section>

      <main id="icerik" className="px-4 pt-6 pb-14 sm:px-8 sm:pt-8 sm:pb-16">
        <div className="mx-auto w-full max-w-[1600px]">
          <h2 className="mb-4 font-display text-sm font-medium tracking-[0.22em] text-amber/90 uppercase">
            {t.hall}
          </h2>

          {/* Symmetrical 3x3 Hol Grid */}
          <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {allDoors.map((door) => {
              const isClosed = "closed" in door && door.closed;
              return (
                <li key={door.href} className="h-full min-w-0">
                  {isClosed ? (
                    <div
                      aria-disabled="true"
                      className="card-slate flex h-full min-h-52 flex-col justify-between border border-chalk/10 px-5 py-5 text-chalk/55"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] tracking-[0.18em] text-chalk/40 uppercase">
                          <span>{door.badge}</span>
                          <span aria-hidden className="font-display text-2xl leading-none text-chalk/45">
                            {door.glyph}
                          </span>
                        </div>
                        <span className="mt-4 block font-display text-3xl font-medium tracking-[0.01em]">
                          {door.title}
                        </span>
                        <span className="mt-2 block text-sm leading-6 text-chalk/50">
                          {door.line}
                        </span>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-chalk/10 pt-3 text-[10px] tracking-[0.18em] text-chalk/45 uppercase">
                        <span>{t.closed}</span>
                        <span aria-hidden>—</span>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={localizeHref(door.href)}
                      className="card-slate group flex h-full min-h-52 flex-col justify-between border border-chalk/12 px-5 py-5 text-chalk transition-colors hover:border-amber/50"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] text-chalk/55 uppercase">
                          <span className="truncate">{door.badge}</span>
                          <span
                            aria-hidden
                            className="shrink-0 font-display text-2xl leading-none text-amber/85 transition-transform group-hover:scale-110 group-hover:text-amber"
                          >
                            {door.glyph}
                          </span>
                        </div>
                        <span className="mt-4 block font-display text-3xl font-medium tracking-[0.01em] transition-colors group-hover:text-amber">
                          {door.title}
                        </span>
                        <span className="mt-2 block text-sm leading-6 text-chalk/72">
                          {door.line}
                        </span>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-chalk/10 pt-3 text-[10px] tracking-[0.18em] text-chalk/55 uppercase group-hover:text-amber">
                        <span>{t.open}</span>
                        <span aria-hidden>→</span>
                      </div>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Link
              href={localizeHref("/gunluk")}
              className="hearth-sanctum group flex min-w-0 flex-col justify-between gap-4 border border-amber/40 px-6 py-5 transition-colors hover:border-amber sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-amber uppercase">
                  <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === "en"
                      ? "DAILY HEARTH LEAVES · RUNES, ENKI & MARDUK'S 50 NAMES"
                      : lang === "sv"
                        ? "DAGLIGA HÄRDBLAD · RUNOR, ENKI & MARDUKS 50 NAMN"
                        : "GÜNLÜK OCAK YAPRAKLARI · RÜNLER, ENKİ & MARDUK’UN 50 İSMİ"}
                  </span>
                </span>
                <span className="mt-1.5 block font-display text-2xl font-medium text-chalk transition-colors group-hover:text-amber sm:text-3xl">
                  {lang === "en"
                    ? "Daily Hearth Leaves · Chronicle of Ancient Lore"
                    : lang === "sv"
                      ? "Dagliga Härdblad · Krönika över Forntida Visdom"
                      : "Günlük Ocak Yaprakları · Kadim Bilgelik Kütüğü"}
                </span>
                <span className="mt-1 block text-sm text-chalk/75">
                  {lang === "en"
                    ? "Primary-source studies: Elder Futhark Rune Guide, Enki & the Abzu, Marduk’s 50 Names, Altai Od Ana, Huld Manuscript, and 36 Decans."
                    : lang === "sv"
                      ? "Primärkällstudier: Äldre Futhark-runguiden, Enki & Abzu, Marduks 50 namn, Od Ana och Huld-handskriften."
                      : "Elder Futhark Rune (Rün) Rehberi, Enki ve Abzu Bilgeliği, Marduk’un 50 İsmi, Od Ana, 1860 Huld El Yazması, Babil Akītu Yemini, Vörðr ve Yada Taşı."}
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap border border-amber/50 bg-amber/15 px-4 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-amber uppercase transition-colors group-hover:bg-amber group-hover:text-ink">
                {t.open} →
              </span>
            </Link>

            <Link
              href={localizeHref("/sozluk")}
              className="card-slate group flex min-w-0 flex-col justify-between gap-4 border border-chalk/20 px-6 py-5 transition-colors hover:border-amber/60 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-amber/90 uppercase">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === "en"
                      ? "WINTER HALL LEXICON · VI ANCIENT TRADITIONS"
                      : lang === "sv"
                        ? "VINTERHALLEN ORDBOK · VI FORNTIDA TRADITIONER"
                        : "KIŞ ODASI SÖZLÜĞÜ · VI KADİM GELENEK DİZİNİ"}
                  </span>
                </span>
                <span className="mt-1.5 block font-display text-2xl font-medium text-chalk transition-colors group-hover:text-amber sm:text-3xl">
                  {lang === "en"
                    ? "Lexicon of Ancient Terms & Etymologies"
                    : lang === "sv"
                      ? "Ordbok över Forntida Termer & Etymologi"
                      : "Kadim Terimler Sözlüğü ve Etimoloji"}
                </span>
                <span className="mt-1 block text-sm text-chalk/75">
                  {lang === "en"
                    ? "Pronunciation, linguistic roots, and definitions of Abzu, ME, Nibiru, Marduk-Ra, Ørlög, Galdr, Fidhchell, Tös, and Hermetic Decans."
                    : lang === "sv"
                      ? "Uttal, språkliga rötter och definitioner av Abzu, ME, Nibiru, Marduk-Ra, Ørlög, Galdr, Fidhchell, Tös och dekaner."
                      : "Abzu, ME, Şimti, Nibiru, Marduk-Ra, Ørlög, Galdr, Vörðr, Aicme, Tös, Düngür ve 36 Dekan kavramlarının telaffuz ve etimolojisi."}
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap border border-chalk/30 bg-black/50 px-4 py-2.5 font-display text-xs font-semibold tracking-[0.18em] text-chalk uppercase transition-colors group-hover:border-amber group-hover:text-amber">
                {t.open} →
              </span>
            </Link>
          </div>

          <div id="dogum-muhru" className="scroll-mt-24">
            <BirthSealFinder />
          </div>

          <AppsHomeStrip />

          <NewsletterHearth />
        </div>
      </main>
    </HallShell>
  );
}
