"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useLanguage } from "@/components/language";
import { PlanetIcon, type PlanetIconKind } from "@/components/sacred-icons";
import { runes } from "@/content/runes";
import { formatSkyClock, formatSkyDate, readSky } from "@/lib/sky";
import { skyAdvice, skyNames } from "@/lib/sky-copy";

const locale = { tr: "tr-TR", en: "en-GB", sv: "sv-SE" } as const;

type SkyDispatchItem = {
  icon: PlanetIconKind;
  tag: string;
  title: string;
  href: string;
};

const SKY_DISPATCHES: Record<
  "tr" | "en" | "sv",
  {
    liveHeading: string;
    archiveHeading: string;
    allLabel: string;
    items: readonly SkyDispatchItem[];
  }
> = {
  tr: {
    liveHeading: "Güncel Gökyüzü Gündemi & Burç Yorumları",
    archiveHeading: "Öne Çıkan Gökyüzü Okumaları & Burç Arşivi",
    allLabel: "Tüm Gökyüzü Notları →",
    items: [
      {
        icon: "full-moon",
        tag: "24 KASIM 2026 · 2° İKİZLER",
        title: "İkizler Dolunayı & 12 Burç",
        href: "/astroloji/ikizler-dolunayi",
      },
      {
        icon: "new-moon",
        tag: "9 KASIM 2026 · 17° AKREP",
        title: "Akrep Yeniayı & 12 Burç",
        href: "/astroloji/akrep-yeniayi",
      },
      {
        icon: "mercury",
        tag: "24 EKİM – 13 KASIM 2026",
        title: "Merkür Akrep Retrosu",
        href: "/astroloji/merkur-retrosu",
      },
      {
        icon: "full-moon",
        tag: "26 EKİM 2026 · 3° BOĞA",
        title: "Boğa Dolunayı & 12 Burç",
        href: "/astroloji/boga-dolunayi",
      },
    ],
  },
  en: {
    liveHeading: "Active Sky Dispatches & Horoscopes",
    archiveHeading: "Featured Sky Readings & Sign Archive",
    allLabel: "All Sky Notes →",
    items: [
      {
        icon: "full-moon",
        tag: "24 NOV 2026 · 2° GEMINI",
        title: "Gemini Full Moon & 12 Signs",
        href: "/astroloji/ikizler-dolunayi",
      },
      {
        icon: "new-moon",
        tag: "9 NOV 2026 · 17° SCORPIO",
        title: "Scorpio New Moon & 12 Signs",
        href: "/astroloji/akrep-yeniayi",
      },
      {
        icon: "mercury",
        tag: "24 OCT – 13 NOV 2026",
        title: "Mercury Retrograde in Scorpio",
        href: "/astroloji/merkur-retrosu",
      },
      {
        icon: "full-moon",
        tag: "26 OCT 2026 · 3° TAURUS",
        title: "Taurus Full Moon & 12 Signs",
        href: "/astroloji/boga-dolunayi",
      },
    ],
  },
  sv: {
    liveHeading: "Aktuella Himmelsnoter & Horoskop",
    archiveHeading: "Utvalda Himmelsläsningar & Teckenarkiv",
    allLabel: "Alla Himmelsnoter →",
    items: [
      {
        icon: "full-moon",
        tag: "24 NOV 2026 · 2° TVILLINGARNA",
        title: "Fullmåne i Tvillingarna",
        href: "/astroloji/ikizler-dolunayi",
      },
      {
        icon: "new-moon",
        tag: "9 NOV 2026 · 17° SKORPIONEN",
        title: "Nymåne i Skorpionen",
        href: "/astroloji/akrep-yeniayi",
      },
      {
        icon: "mercury",
        tag: "24 OKT – 13 NOV 2026",
        title: "Merkurius Retrograd i Skorpionen",
        href: "/astroloji/merkur-retrosu",
      },
      {
        icon: "full-moon",
        tag: "26 OKT 2026 · 3° OXEN",
        title: "Fullmåne i Oxen & 12 Tecken",
        href: "/astroloji/boga-dolunayi",
      },
    ],
  },
};

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

function secondNow(): number {
  return Math.floor(Date.now() / 1000);
}

function serverSecondSnapshot(): null {
  return null;
}

const HOUR_WORK_MAP: Record<
  string,
  { href: string; label: Record<"tr" | "en" | "sv", string> }
> = {
  sun: {
    href: "/shop/golden-divine-oil",
    label: {
      tr: "Güneş Saati Eseri: Golden Divine Oil",
      en: "Solar Hour Work: Golden Divine Oil",
      sv: "Soltimmens Verk: Golden Divine Oil",
    },
  },
  moon: {
    href: "/shop/silver-moon-elixir",
    label: {
      tr: "Ay Saati Eseri: Silver Moon Elixir",
      en: "Lunar Hour Work: Silver Moon Elixir",
      sv: "Måntimmens Verk: Silver Moon Elixir",
    },
  },
  venus: {
    href: "/shop/velvet-love-oil",
    label: {
      tr: "Venüs Saati Eseri: Velvet Love Oil",
      en: "Venus Hour Work: Velvet Love Oil",
      sv: "Venustimmens Verk: Velvet Love Oil",
    },
  },
  mercury: {
    href: "/shop/yesil-ahit-ekitap",
    label: {
      tr: "Merkür Saati Eseri: Yeşil Ahit e-Kitap",
      en: "Mercury Hour Work: Green Covenant e-Book",
      sv: "Merkuriustimmens Verk: Gröna Förbundets e-bok",
    },
  },
  mars: {
    href: "/shop/sacred-shield-oil",
    label: {
      tr: "Mars Saati Eseri: Sacred Shield Oil",
      en: "Mars Hour Work: Sacred Shield Oil",
      sv: "Marstimmens Verk: Sacred Shield Oil",
    },
  },
  jupiter: {
    href: "/shop/celestial-elixir-oil",
    label: {
      tr: "Jüpiter Saati Eseri: Celestial Elixir",
      en: "Jupiter Hour Work: Celestial Elixir",
      sv: "Jupitertimmens Verk: Celestial Elixir",
    },
  },
  saturn: {
    href: "/shop/black-salt",
    label: {
      tr: "Satürn Saati Eseri: Black Salt",
      en: "Saturn Hour Work: Black Salt",
      sv: "Saturnustimmens Verk: Black Salt",
    },
  },
};

export function SkyNote() {
  const { lang, t } = useLanguage();
  // Returning null on SSR eliminates React hydration error #418 and stale build-time dates.
  const second = useSyncExternalStore(subscribe, secondNow, serverSecondSnapshot);
  const dispatch = SKY_DISPATCHES[lang];

  const sky = second !== null ? readSky(new Date(second * 1000)) : null;
  const names = skyNames[lang];
  const isArchivePeriod =
    sky !== null && sky.date.getTime() > Date.UTC(2026, 10, 30, 23, 59, 59);

  const daySeed = sky
    ? sky.date.getUTCFullYear() * 366 +
      sky.date.getUTCMonth() * 31 +
      sky.date.getUTCDate()
    : 0;
  const dailyRune = runes[daySeed % runes.length];
  const currentHourWork = sky
    ? (HOUR_WORK_MAP[sky.hour] ?? HOUR_WORK_MAP.sun)
    : HOUR_WORK_MAP.sun;

  return (
    <div className="mt-7 w-full max-w-lg min-w-0">
      <div className="min-h-[156px]">
        {sky ? (
          <>
            <time
              dateTime={sky.date.toISOString()}
              className="block text-[10px] tracking-[0.16em] text-chalk/50 uppercase"
            >
              {formatSkyDate(sky.date, locale[lang])}
            </time>
            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[10px] tracking-[0.14em] text-chalk/45 uppercase">
              <div>
                <dt className="inline">{t.sky.phase}</dt>{" "}
                <dd className="inline text-chalk/75">{names.phase[sky.phase]}</dd>
              </div>
              <div>
                <dt className="inline">{t.sky.sign}</dt>{" "}
                <dd className="inline text-chalk/75">{names.sign[sky.sign]}</dd>
              </div>
              <div>
                <dt className="inline">{t.sky.hour}</dt>{" "}
                <dd className="inline text-chalk/75">{names.hour[sky.hour]}</dd>
              </div>
            </dl>
            <p className="mt-3 text-base leading-7 text-chalk/90">
              {skyAdvice(lang, sky)}
            </p>
            <p
              className="mt-3 font-display text-sm tracking-[0.28em] text-chalk/50 tabular-nums"
              aria-label={formatSkyClock(sky.date)}
            >
              {formatSkyClock(sky.date)}
            </p>
          </>
        ) : (
          <div aria-hidden="true" className="space-y-3">
            <div className="h-3 w-36 bg-chalk/10" />
            <div className="flex gap-4">
              <div className="h-3 w-24 bg-chalk/10" />
              <div className="h-3 w-20 bg-chalk/10" />
              <div className="h-3 w-20 bg-chalk/10" />
            </div>
            <div className="h-16 w-full bg-chalk/[0.06]" />
            <div className="h-3.5 w-24 bg-chalk/10" />
          </div>
        )}
      </div>

      {/* Daily Guardian Rune & Planetary Hour Work */}
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href={`/runler/${dailyRune.slug}`}
          className="inline-flex max-w-full items-center gap-2 border border-amber/35 bg-amber/10 px-3 py-1.5 text-[11px] tracking-[0.12em] text-amber uppercase transition hover:bg-amber hover:text-ink"
        >
          <span aria-hidden="true" className="shrink-0">
            {dailyRune.glyph}
          </span>
          <span className="truncate">
            {lang === "en"
              ? `Daily Rune: ${dailyRune.name}`
              : lang === "sv"
                ? `Dagens Runa: ${dailyRune.name}`
                : `Günün Rünü: ${dailyRune.name}`}
          </span>
        </Link>
        <Link
          href={currentHourWork.href}
          className="inline-flex max-w-full items-center gap-2 border border-chalk/20 bg-soot/65 px-3 py-1.5 text-[11px] tracking-[0.12em] text-chalk/85 uppercase transition hover:border-amber hover:text-amber"
        >
          <PlanetIcon kind="urn" className="h-3.5 w-3.5 shrink-0 text-amber/85" />
          <span className="truncate">{currentHourWork.label[lang]}</span>
        </Link>
      </div>

      {/* Sky Dispatches Strip */}
      <div className="mt-5 border-t border-chalk/12 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] tracking-[0.16em] text-chalk/55 uppercase">
            {isArchivePeriod ? dispatch.archiveHeading : dispatch.liveHeading}
          </span>
          <Link
            href="/astroloji"
            className="whitespace-nowrap text-[10px] tracking-[0.14em] text-chalk/65 uppercase transition-colors hover:text-amber"
          >
            {dispatch.allLabel}
          </Link>
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {dispatch.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex min-w-0 items-center justify-between border border-chalk/12 bg-chalk/[0.02] px-3 py-2 transition-colors hover:border-amber/40 hover:bg-chalk/[0.05]"
            >
              <div className="min-w-0 pr-2">
                <span className="block text-[9px] tracking-[0.14em] text-chalk/45 uppercase">
                  {item.tag}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 truncate font-display text-sm font-medium text-chalk/90 group-hover:text-amber">
                  <PlanetIcon kind={item.icon} className="h-3.5 w-3.5 shrink-0 text-amber/80" />
                  <span className="truncate">{item.title}</span>
                </span>
              </div>
              <span
                aria-hidden
                className="shrink-0 text-xs text-chalk/45 transition-transform group-hover:translate-x-0.5 group-hover:text-amber"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
