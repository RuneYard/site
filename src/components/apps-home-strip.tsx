"use client";

import { ArrowUpRight, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language";
import { apps } from "@/content/apps";

const UI = {
  tr: {
    badge: "RESMİ MOBİL UYGULAMALAR · iOS & ANDROID",
    title: "RuneYard Uygulama Ekosistemi",
    sub: "Rünler, ay ve gezegen saatleri, rüya analizi, okült botanik, kelime oyunu ve kuzey hikâyeleri — tümü App Store ve Google Play’de yayında.",
    allLabel: "Tüm Uygulama Odaları →",
    details: "İncele →",
  },
  en: {
    badge: "OFFICIAL MOBILE APPS · iOS & ANDROID",
    title: "The RuneYard App Ecosystem",
    sub: "Runes, lunar and planetary hours, Jungian dreamwork, occult botany, word puzzles, and northern storytelling — live on iOS & Android.",
    allLabel: "All App Rooms →",
    details: "Details →",
  },
  sv: {
    badge: "OFFICIELLA MOBILAPPAR · iOS & ANDROID",
    title: "RuneYards App-ekosystem",
    sub: "Runor, mån- och planettimmar, drömarbete, botanik, ordpussel och nordiskt berättande — live på iOS & Android.",
    allLabel: "Alla Apprum →",
    details: "Detaljer →",
  },
} as const;

export function AppsHomeStrip() {
  const { lang, localizeHref } = useLanguage();
  const ui = UI[lang];

  return (
    <section
      id="uygulamalar"
      aria-label={ui.title}
      className="mt-8 border border-amber/35 bg-gradient-to-br from-[#141c19] via-[#0f1513] to-[#0a0d0c] p-5 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-amber/20 pb-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-amber uppercase">
            <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{ui.badge}</span>
          </span>
          <h2 className="mt-2 font-display text-3xl font-medium text-chalk sm:text-4xl">
            {ui.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-chalk/72">
            {ui.sub}
          </p>
        </div>
        <Link
          href={localizeHref("/uygulamalar")}
          className="shrink-0 whitespace-nowrap font-display text-xs tracking-[0.16em] text-amber uppercase hover:underline"
        >
          {ui.allLabel}
        </Link>
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <li
            key={app.slug}
            className="card-slate flex min-w-0 flex-col justify-between border border-chalk/12 p-4 transition hover:border-amber/50"
          >
            <div>
              <div className="flex items-start gap-3.5">
                <Link
                  href={localizeHref(`/uygulamalar/${app.slug}`)}
                  className="relative h-16 w-16 shrink-0 overflow-hidden border border-amber/30 bg-ink"
                >
                  <Image
                    src={app.image}
                    alt={app.name}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <span className="inline-block border border-chalk/15 bg-black/40 px-2 py-0.5 text-[9px] tracking-[0.12em] text-amber/90 uppercase">
                    {app.statusLabel[lang]}
                  </span>
                  <h3 className="mt-1.5 truncate font-display text-xl font-medium text-chalk">
                    <Link
                      href={localizeHref(`/uygulamalar/${app.slug}`)}
                      className="hover:text-amber"
                    >
                      {app.name}
                    </Link>
                  </h3>
                </div>
              </div>
              <p className="mt-3 line-clamp-2 text-xs leading-5 text-chalk/72">
                {app.line[lang]}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-chalk/10 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {app.googlePlay && (
                  <a
                    href={app.googlePlay}
                    target="_blank"
                    rel="noopener noreferrer"
                    lang="en"
                    className="inline-flex items-center gap-1 whitespace-nowrap border border-amber/50 bg-amber/12 px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-amber uppercase transition hover:bg-amber hover:text-ink"
                  >
                    <span>Google Play</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                )}
                {app.appStore && (
                  <a
                    href={app.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    lang="en"
                    className="inline-flex items-center gap-1 whitespace-nowrap border border-amber/50 bg-amber/12 px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-amber uppercase transition hover:bg-amber hover:text-ink"
                  >
                    <span>App Store</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
              <Link
                href={localizeHref(`/uygulamalar/${app.slug}`)}
                className="whitespace-nowrap text-[10px] tracking-[0.12em] text-chalk/60 uppercase hover:text-amber"
              >
                {ui.details}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
