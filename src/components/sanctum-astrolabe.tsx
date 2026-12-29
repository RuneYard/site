"use client";

import { Dices, Image as ImageIcon, Sparkles, Volume2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/components/language";
import { PortraitMark } from "@/components/portrait-mark";
import {
  PlanetIcon,
  ZODIAC_ORDER,
  ZODIAC_SVG_PATHS,
} from "@/components/sacred-icons";
import { runes, type Rune } from "@/content/runes";
import {
  DEFAULT_SEASONAL_RITUAL,
  getSeasonalRitual,
  type SeasonalRitual,
} from "@/lib/seasonal-ritual";

const UI = {
  tr: {
    badge: "CANLI RÜN ÇARKI & GÖKYÜZÜ PUSULASI · 24 RÜN",
    viewAstrolabe: "Rün Çarkı",
    viewGallery: "Galeri",
    drawBtn: "Keseden Rün Çek",
    drawingBtn: "Rünler Karışıyor...",
    galdrBtn: "Sesi Dinle",
    openRune: "Anlamını Oku →",
    hint: "Çarktaki 24 ründen birine dokun veya «Keseden Rün Çek»e bas",
    ritualCta: "Ritüeli Oku →",
    shopBadge: "ATÖLYE & MAĞAZA · SHOPIER",
    shopTitle: "Yeşil Ahit e-Kitap & Ritüel İksirleri",
    shopDesc:
      "Kadim Bitkilerle Çalışma Sanatı (485 TL) ve kişiye özel kodlanan %100 doğal yağlar, iksirler ve danışmanlıklar.",
    shopAll: "Mağaza (19)",
    shopBuyPrefix: "SHOPIER",
    shopBuySuffix: "ile Al →",
  },
  en: {
    badge: "LIVE RUNE WHEEL & SKY COMPASS · 24 RUNES",
    viewAstrolabe: "Rune Wheel",
    viewGallery: "Gallery",
    drawBtn: "Draw a Rune",
    drawingBtn: "Drawing Stone...",
    galdrBtn: "Listen",
    openRune: "Read Meaning →",
    hint: "Tap any of the 24 runes on the wheel or click 'Draw a Rune'",
    ritualCta: "Read Ritual →",
    shopBadge: "WORKSHOP & STORE · SHOPIER",
    shopTitle: "The Green Covenant e-Book & Ritual Elixirs",
    shopDesc:
      "Art of Working with Ancient Plants (485 TL) plus personally encoded botanical oils, salts, and consultations.",
    shopAll: "Shop (19)",
    shopBuyPrefix: "SHOPIER",
    shopBuySuffix: "→",
  },
  sv: {
    badge: "LEVANDE RUNHJUL & HIMMELSKOMPASS · 24 RUNOR",
    viewAstrolabe: "Runhjul",
    viewGallery: "Galleri",
    drawBtn: "Dra en Runa",
    drawingBtn: "Blandar Runor...",
    galdrBtn: "Lyssna",
    openRune: "Läs Betydelse →",
    hint: "Tryck på valfri runa i hjulet eller klicka på 'Dra en Runa'",
    ritualCta: "Läs Ritual →",
    shopBadge: "ATELJÉ & BUTIK · SHOPIER",
    shopTitle: "Det Gröna Förbundets e-Bok & Elixir",
    shopDesc:
      "Konsten att arbeta med forntida växter (485 TL) samt personligt kodade oljor, salter och konsultationer.",
    shopAll: "Butik (19)",
    shopBuyPrefix: "SHOPIER",
    shopBuySuffix: "→",
  },
} as const;

const noopAstrolabeSub = () => () => {};
function clientDaySeed(): number {
  const now = new Date();
  return now.getUTCFullYear() * 366 + now.getUTCMonth() * 31 + now.getUTCDate();
}

export function SanctumAstrolabe() {
  const { lang } = useLanguage();
  const ui = UI[lang];

  const [viewMode, setViewMode] = useState<"astrolabe" | "gallery">(
    "astrolabe",
  );
  const daySeed = useSyncExternalStore(noopAstrolabeSub, clientDaySeed, () => null);
  const [overrideIdx, setOverrideIdx] = useState<number | null>(null);
  const [isCasting, setIsCasting] = useState(false);

  const selectedIdx = overrideIdx ?? (daySeed !== null ? daySeed % runes.length : 0);
  const ritual: SeasonalRitual =
    daySeed !== null ? getSeasonalRitual(new Date()) : DEFAULT_SEASONAL_RITUAL;

  const activeRune: Rune = runes[selectedIdx] ?? runes[0];

  function handleCastStone() {
    if (isCasting) return;
    setIsCasting(true);
    try {
      const stoneAudio = new Audio("/audio/tas.mp3");
      stoneAudio.volume = 0.65;
      stoneAudio.play().catch(() => {});
    } catch {
      // ignore audio error
    }

    let ticks = 0;
    const interval = window.setInterval(() => {
      ticks += 1;
      setOverrideIdx(Math.floor(Math.random() * runes.length));
      if (ticks >= 9) {
        window.clearInterval(interval);
        setIsCasting(false);
      }
    }, 75);
  }

  function handlePlayGaldr(rune: Rune) {
    try {
      const audio = new Audio(`/audio/galdr/${rune.slug}.mp3`);
      audio.play().catch(() => {});
    } catch {
      // ignore
    }
  }

  if (viewMode === "gallery") {
    return (
      <div className="flex h-full min-w-0 flex-col justify-between gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border border-chalk/12 bg-soot/75 px-3.5 py-2">
          <span className="text-[10px] tracking-[0.18em] text-amber uppercase">
            {ui.badge}
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode("astrolabe")}
              className="inline-flex items-center gap-1.5 border border-chalk/20 bg-ink/70 px-2.5 py-1 text-[10px] tracking-[0.14em] text-chalk/75 uppercase hover:border-amber hover:text-amber"
            >
              <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{ui.viewAstrolabe}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("gallery")}
              className="inline-flex items-center gap-1.5 border border-[#e5be73] bg-[#d4a857] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#141a1c] uppercase"
            >
              <ImageIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{ui.viewGallery}</span>
            </button>
          </div>
        </div>
        <div className="flex-1">
          <PortraitMark />
        </div>
      </div>
    );
  }

  const cx = 280;
  const cy = 280;
  const rOuter = 258;
  const rRune = 216;
  const rMid = 166;
  const rZodiac = 142;
  const rInner = 106;

  const selAngleDeg = -90 + selectedIdx * 15;
  const selAngleRad = (selAngleDeg * Math.PI) / 180;
  const selX = cx + rRune * Math.cos(selAngleRad);
  const selY = cy + rRune * Math.sin(selAngleRad);

  const octagramPtsA = Array.from({ length: 4 }, (_, i) => {
    const a = ((i * 90 - 90) * Math.PI) / 180;
    return `${(cx + rMid * Math.cos(a)).toFixed(1)},${(
      cy +
      rMid * Math.sin(a)
    ).toFixed(1)}`;
  }).join(" ");

  const octagramPtsB = Array.from({ length: 4 }, (_, i) => {
    const a = ((i * 90 - 45) * Math.PI) / 180;
    return `${(cx + rMid * Math.cos(a)).toFixed(1)},${(
      cy +
      rMid * Math.sin(a)
    ).toFixed(1)}`;
  }).join(" ");

  const firstSentence =
    activeRune.text[lang][0].split(". ").slice(0, 2).join(". ") + ".";

  return (
    <div className="wet-ink bronze-frame flex h-full min-w-0 flex-col justify-between p-4 sm:p-6">
      {/* Top Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-chalk/12 pb-3">
        <span className="text-[10px] font-medium tracking-[0.18em] text-amber uppercase">
          {ui.badge}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode("astrolabe")}
            className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#e5be73] bg-[#d4a857] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#141a1c] uppercase"
          >
            <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{ui.viewAstrolabe}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("gallery")}
            className="inline-flex items-center gap-1.5 whitespace-nowrap border border-chalk/20 bg-soot/80 px-2.5 py-1 text-[10px] tracking-[0.14em] text-chalk/75 uppercase transition hover:border-amber hover:text-amber"
          >
            <ImageIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{ui.viewGallery}</span>
          </button>
        </div>
      </div>

      {/* Interactive SVG Astrolabe Wheel */}
      <div className="relative my-2 flex flex-col items-center justify-center">
        <svg
          viewBox="0 0 560 560"
          className="h-auto w-full max-w-[430px] select-none"
          role="img"
          aria-label={ui.badge}
        >
          <defs>
            <radialGradient id="sanctumCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d8ae5e" stopOpacity="0.18" />
              <stop offset="65%" stopColor="#151d1a" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#090c0b" stopOpacity="1" />
            </radialGradient>
          </defs>

          <circle
            cx={cx}
            cy={cy}
            r={rOuter}
            fill="url(#sanctumCoreGlow)"
            stroke="#a8824a"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <circle
            cx={cx}
            cy={cy}
            r={246}
            fill="none"
            stroke="#efe8d8"
            strokeWidth="0.6"
            strokeOpacity="0.18"
          />

          {Array.from({ length: 72 }, (_, i) => {
            const deg = i * 5;
            const rad = (deg * Math.PI) / 180;
            const isMajor = deg % 15 === 0;
            const r1 = isMajor ? 246 : 251;
            const r2 = 258;
            return (
              <line
                key={deg}
                x1={cx + r1 * Math.cos(rad)}
                y1={cy + r1 * Math.sin(rad)}
                x2={cx + r2 * Math.cos(rad)}
                y2={cy + r2 * Math.sin(rad)}
                stroke={isMajor ? "#d8ae5e" : "#efe8d8"}
                strokeWidth={isMajor ? "1.2" : "0.6"}
                strokeOpacity={isMajor ? "0.65" : "0.22"}
              />
            );
          })}

          {[0, 120, 240].map((deg) => {
            const rad = ((deg - 97.5) * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={cx + rInner * Math.cos(rad)}
                y1={cy + rInner * Math.sin(rad)}
                x2={cx + 246 * Math.cos(rad)}
                y2={cy + 246 * Math.sin(rad)}
                stroke="#d8ae5e"
                strokeWidth="1"
                strokeDasharray="3 3"
                strokeOpacity="0.35"
              />
            );
          })}

          <circle
            cx={cx}
            cy={cy}
            r={rMid}
            fill="none"
            stroke="#a8824a"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <polygon
            points={octagramPtsA}
            fill="none"
            stroke="#d8ae5e"
            strokeWidth="0.8"
            strokeOpacity="0.22"
          />
          <polygon
            points={octagramPtsB}
            fill="none"
            stroke="#d8ae5e"
            strokeWidth="0.8"
            strokeOpacity="0.22"
          />

          {/* 12 Monochrome Gold Zodiac Vector Paths */}
          <circle
            cx={cx}
            cy={cy}
            r={rZodiac - 16}
            fill="none"
            stroke="#efe8d8"
            strokeWidth="0.6"
            strokeOpacity="0.16"
          />
          {ZODIAC_ORDER.map((sign, idx) => {
            const rad = ((-90 + idx * 30 + 15) * Math.PI) / 180;
            const zx = cx + rZodiac * Math.cos(rad);
            const zy = cy + rZodiac * Math.sin(rad);
            return (
              <g
                key={sign}
                transform={`translate(${zx.toFixed(1)}, ${zy.toFixed(1)}) scale(0.58) translate(-12, -12)`}
              >
                <path
                  d={ZODIAC_SVG_PATHS[sign]}
                  fill="none"
                  stroke="#d8ae5e"
                  strokeOpacity="0.68"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

          {/* Golden Pointer Ray to Active Rune */}
          <line
            x1={cx}
            y1={cy}
            x2={selX}
            y2={selY}
            stroke="#d8ae5e"
            strokeWidth="1.8"
            strokeOpacity="0.75"
          />

          {runes.map((rItem, idx) => {
            const deg = -90 + idx * 15;
            const rad = (deg * Math.PI) / 180;
            const rx = cx + rRune * Math.cos(rad);
            const ry = cy + rRune * Math.sin(rad);
            const isSelected = idx === selectedIdx;

            return (
              <g
                key={rItem.slug}
                onClick={() => setOverrideIdx(idx)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle
                    cx={rx}
                    cy={ry}
                    r={22}
                    fill="none"
                    stroke="#d8ae5e"
                    strokeWidth="1.2"
                    strokeOpacity="0.85"
                  />
                )}
                <circle
                  cx={rx}
                  cy={ry}
                  r={isSelected ? 17.5 : 15.5}
                  fill={isSelected ? "#d8ae5e" : "#121916"}
                  stroke={isSelected ? "#efe8d8" : "#a8824a"}
                  strokeWidth={isSelected ? "1.5" : "1"}
                  strokeOpacity={isSelected ? "1" : "0.55"}
                />
                <text
                  x={rx}
                  y={ry + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isSelected ? "#090c0b" : "#efe8d8"}
                  fontSize={isSelected ? "19" : "16"}
                  fontWeight={isSelected ? "bold" : "normal"}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {rItem.glyph}
                </text>
              </g>
            );
          })}

          <circle
            cx={cx}
            cy={cy}
            r={rInner}
            fill="#0b100e"
            stroke="#d8ae5e"
            strokeWidth="1.6"
          />
          <circle
            cx={cx}
            cy={cy}
            r={rInner - 6}
            fill="none"
            stroke="#a8824a"
            strokeWidth="0.7"
            strokeOpacity="0.5"
          />

          <text
            x={cx}
            y={cy - 64}
            textAnchor="middle"
            fill="#d8ae5e"
            fontSize="10"
            letterSpacing="2.5"
          >
            {String(activeRune.index).padStart(2, "0")} / XXIV · AETT{" "}
            {activeRune.aett}
          </text>

          <text
            x={cx}
            y={cy - 8}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#efe8d8"
            fontSize="64"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {activeRune.glyph}
          </text>

          <text
            x={cx}
            y={cy + 46}
            textAnchor="middle"
            fill="#efe8d8"
            fontSize="20"
            fontWeight="bold"
            letterSpacing="2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {activeRune.name.toUpperCase()}
          </text>

          <text
            x={cx}
            y={cy + 68}
            textAnchor="middle"
            fill="#d8ae5e"
            fillOpacity="0.85"
            fontSize="11"
            letterSpacing="1.5"
          >
            {activeRune.protoGermanic} · [{activeRune.phoneme}]
          </text>
        </svg>

        <p className="mt-1 text-center text-[11px] tracking-[0.12em] text-chalk/55">
          {ui.hint}
        </p>
      </div>

      {/* Selected Rune Action & Reading Box */}
      <div className="border border-amber/35 bg-soot/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-chalk/12 pb-3">
          <div className="min-w-0">
            <span className="text-[10px] tracking-[0.16em] text-amber uppercase">
              {activeRune.element[lang]} · {activeRune.deities.join(" · ")}
            </span>
            <h3 className="font-display text-xl text-chalk">
              {activeRune.glyph} {activeRune.name} —{" "}
              <span className="text-base font-normal text-amber/90 italic">
                {activeRune.subtitle[lang]}
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCastStone}
              className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#e5be73] bg-[#d4a857] px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#141a1c] uppercase shadow-[0_2px_12px_rgba(212,168,87,0.3)] transition hover:bg-[#e5be73]"
            >
              <Dices className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{isCasting ? ui.drawingBtn : ui.drawBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handlePlayGaldr(activeRune)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap border border-chalk/25 bg-ink/80 px-2.5 py-1.5 text-[11px] tracking-[0.12em] text-chalk/90 uppercase transition hover:border-amber hover:text-amber"
            >
              <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {ui.galdrBtn} [{activeRune.phoneme}]
              </span>
            </button>
            <Link
              href={`/runler/${activeRune.slug}`}
              className="whitespace-nowrap border border-amber/50 bg-amber/12 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-amber uppercase transition hover:bg-amber hover:text-ink"
            >
              {ui.openRune}
            </Link>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-6 text-chalk/80 sm:text-[13px]">
          {firstSentence}
        </p>
      </div>

      {/* Bottom 2-Column Spotlight: Seasonal Ritual + Shopier Workshop with Real Thumbnails */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          href={ritual.href}
          className="card-slate group flex min-w-0 flex-col justify-between border border-chalk/14 p-3.5 transition hover:border-amber/55"
        >
          <div className="flex items-start gap-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-amber/30 bg-ink sm:h-16 sm:w-16">
              <Image
                src={ritual.image}
                alt={ritual.title[lang]}
                fill
                sizes="64px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block text-[9px] font-semibold tracking-[0.16em] text-amber uppercase">
                ⚝ {ritual.badge[lang]}
              </span>
              <h4 className="mt-1 font-display text-base leading-snug text-chalk transition-colors group-hover:text-amber">
                {ritual.title[lang]}
              </h4>
            </div>
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-chalk/70">
            {ritual.desc[lang]}
          </p>
          <span className="mt-2.5 inline-block text-[10px] font-medium tracking-[0.16em] text-amber uppercase">
            {ui.ritualCta}
          </span>
        </Link>

        <div className="card-slate flex min-w-0 flex-col justify-between border border-chalk/14 p-3.5">
          <div className="flex items-start gap-3">
            <Link
              href="/shop/yesil-ahit-ekitap"
              className="relative h-14 w-14 shrink-0 overflow-hidden border border-amber/30 bg-ink sm:h-16 sm:w-16"
            >
              <Image
                src="/shop/yesil-ahit-ekitap.jpg"
                alt={ui.shopTitle}
                fill
                sizes="64px"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <span
                lang="en"
                className="inline-flex items-center gap-1 text-[9px] font-semibold tracking-[0.16em] text-amber uppercase"
              >
                <PlanetIcon kind="urn" className="h-3 w-3 shrink-0" />
                <span>{ui.shopBadge}</span>
              </span>
              <h4 className="mt-1 font-display text-base leading-snug text-chalk">
                <Link
                  href="/shop/yesil-ahit-ekitap"
                  className="transition-colors hover:text-amber"
                >
                  {ui.shopTitle}
                </Link>
              </h4>
            </div>
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-chalk/70">
            {ui.shopDesc}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <Link
              href="/shop"
              className="whitespace-nowrap border border-chalk/25 bg-ink/70 px-2.5 py-1 text-[10px] tracking-[0.14em] text-chalk/85 uppercase transition hover:border-amber hover:text-amber"
            >
              {ui.shopAll}
            </Link>
            <a
              href="https://www.shopier.com/runeyard/43358059"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap border border-[#e5be73] bg-[#d4a857] px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-[#141a1c] uppercase transition hover:bg-[#e5be73]"
            >
              <span lang="en">{ui.shopBuyPrefix}</span>
              <span>{ui.shopBuySuffix}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
