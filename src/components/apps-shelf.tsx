"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DreamCompass } from "@/components/dream-compass";
import { HallShell } from "@/components/hall-shell";
import { useLanguage } from "@/components/language";
import { apps, appsHall, findAppBySlug } from "@/content/apps";

function storeHref(url: string) {
  if (!url.startsWith("https://")) return null;
  return url;
}

export function AppsShelf() {
  const { lang, localizeHref, t } = useLanguage();
  const ui = appsHall.ui[lang];

  return (
    <HallShell>
      <main id="icerik" className="mx-auto min-h-[70vh] w-full max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <p lang="en" className="text-[10px] tracking-[0.22em] text-amber/85 uppercase">
          runeyard.net · DIGITAL HEARTH
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.025em] sm:text-6xl">
          {appsHall.title[lang]}
        </h1>
        <p className="mt-3 max-w-2xl font-display text-xl text-chalk/75 italic">
          {appsHall.subtitle[lang]}
        </p>

        <div className="mt-6 max-w-3xl space-y-4">
          {appsHall.intro[lang].map((p) => (
            <p key={p} className="text-base leading-7 text-chalk/80">
              {p}
            </p>
          ))}
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => {
            const play = storeHref(app.googlePlay);
            const store = storeHref(app.appStore);
            return (
              <li
                key={app.slug}
                className="card-slate flex min-w-0 flex-col justify-between overflow-hidden border border-chalk/15 transition-colors hover:border-amber/50"
              >
                <div>
                  <Link href={localizeHref(`/uygulamalar/${app.slug}`)} className="block overflow-hidden bg-black/50">
                    <Image
                      src={app.image}
                      alt={app.name}
                      width={800}
                      height={600}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="px-5 pt-5 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.14em] text-chalk/55 uppercase">
                      <span className="truncate">{app.badge[lang]}</span>
                      <span className="shrink-0 border border-amber/35 bg-amber/10 px-2 py-0.5 text-amber">
                        {app.statusLabel[lang]}
                      </span>
                    </div>

                    <Link href={localizeHref(`/uygulamalar/${app.slug}`)} className="mt-3 block">
                      <h2 className="flex items-baseline gap-2 font-display text-2xl font-medium text-chalk hover:text-amber">
                        <span aria-hidden className="text-amber/85">
                          {app.glyph}
                        </span>
                        <span>{app.name}</span>
                      </h2>
                    </Link>

                    <p className="mt-2 text-sm leading-6 text-chalk/75">{app.line[lang]}</p>

                    <ul className="mt-4 space-y-1.5 border-t border-chalk/10 pt-3.5 text-xs leading-5 text-chalk/70">
                      {app.features[lang].map((feat) => (
                        <li key={feat} className="flex gap-2">
                          <span aria-hidden className="text-amber/65">
                            ·
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-chalk/15 bg-chalk/[0.02] px-5 py-4">
                  {play || store ? (
                    <div className="flex flex-wrap gap-2 text-[10px] tracking-[0.14em] uppercase">
                      {play ? (
                        <a
                          href={play}
                          target="_blank"
                          rel="noopener noreferrer"
                          lang="en"
                          className="inline-flex items-center gap-1 whitespace-nowrap border border-amber/55 bg-amber/12 px-3 py-1.5 font-semibold text-amber transition-colors hover:bg-amber hover:text-ink"
                        >
                          <span>Google Play</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : null}
                      {store ? (
                        <a
                          href={store}
                          target="_blank"
                          rel="noopener noreferrer"
                          lang="en"
                          className="inline-flex items-center gap-1 whitespace-nowrap border border-amber/55 bg-amber/12 px-3 py-1.5 font-semibold text-amber transition-colors hover:bg-amber hover:text-ink"
                        >
                          <span>App Store</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  ) : (
                    <span className="text-[10px] tracking-[0.16em] text-chalk/50 uppercase">
                      {t.apps.soon}
                    </span>
                  )}

                  <Link
                    href={localizeHref(`/uygulamalar/${app.slug}`)}
                    className="font-display text-xs tracking-[0.14em] text-chalk/78 uppercase hover:text-amber"
                  >
                    {ui.openDetails}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

        <DreamCompass />

        <Link
          href={localizeHref("/")}
          className="mt-12 inline-block border border-chalk/30 px-6 py-3 font-display text-sm tracking-[0.14em] text-chalk uppercase hover:border-amber hover:text-amber"
        >
          {t.back}
        </Link>
      </main>
    </HallShell>
  );
}

export function AppDoor({ slug }: { slug: string }) {
  const { lang, localizeHref, t } = useLanguage();
  const app = findAppBySlug(slug);
  if (!app) return null;

  const ui = appsHall.ui[lang];
  const play = storeHref(app.googlePlay);
  const store = storeHref(app.appStore);
  const otherApps = apps.filter((a) => a.slug !== app.slug);

  return (
    <HallShell>
      <main id="icerik" className="mx-auto min-h-[70vh] w-full max-w-4xl px-4 py-12 sm:px-8 sm:py-20">
        <p className="text-[10px] tracking-[0.22em] text-amber/85 uppercase">
          runeyard.net · {app.badge[lang]}
        </p>

        <h1 className="mt-4 flex items-baseline gap-3.5 font-display text-4xl font-medium tracking-[-0.025em] sm:text-6xl">
          <span aria-hidden className="text-[0.85em] text-amber">
            {app.glyph}
          </span>
          <span>{app.name}</span>
        </h1>

        <div className="mt-3 inline-block border border-amber/40 bg-amber/10 px-3 py-1 text-xs tracking-[0.14em] text-amber uppercase">
          {app.statusLabel[lang]}
        </div>

        <p className="mt-6 text-lg leading-8 text-chalk/85">{app.line[lang]}</p>

        <figure className="mt-7 overflow-hidden border border-chalk/15 bg-black/50">
          <Image
            src={app.image}
            alt={app.name}
            width={900}
            height={675}
            priority
            className="aspect-[16/10] w-full object-cover"
          />
        </figure>

        {/* Store Download Buttons */}
        <section className="mt-8 border border-amber/35 bg-amber/[0.04] p-6">
          <p className="text-[10px] tracking-[0.18em] text-amber uppercase">
            {ui.downloadHeading}
          </p>
          {play || store ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {play ? (
                <a
                  href={play}
                  target="_blank"
                  rel="noopener noreferrer"
                  lang="en"
                  className="inline-flex items-center gap-2 border border-[#e5be73] bg-[#d4a857] px-6 py-3 font-display text-xs font-bold tracking-[0.16em] text-[#141a1c] uppercase transition-colors hover:bg-[#e5be73]"
                >
                  <span>Google Play Store</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : null}
              {store ? (
                <a
                  href={store}
                  target="_blank"
                  rel="noopener noreferrer"
                  lang="en"
                  className="inline-flex items-center gap-2 border border-[#e5be73] bg-[#d4a857] px-6 py-3 font-display text-xs font-bold tracking-[0.16em] text-[#141a1c] uppercase transition-colors hover:bg-[#e5be73]"
                >
                  <span>Apple App Store</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : (
            <p className="mt-2 font-display text-lg text-chalk/80">
              {app.statusLabel[lang]}
            </p>
          )}
        </section>

        {/* Core Features List */}
        <section className="mt-10 border border-chalk/15 bg-chalk/[0.02] p-6 sm:p-7">
          <h2 className="font-display text-2xl font-medium text-chalk">
            {ui.featuresLabel}
          </h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-chalk/85">
            {app.features[lang].map((feat, i) => (
              <li key={feat} className="flex gap-3.5">
                <span className="font-display text-sm tracking-[0.14em] text-amber/75">
                  0{i + 1}.
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Detailed Chapters */}
        <div className="mt-10 space-y-6">
          {app.chapters[lang].map((ch, idx) => (
            <section
              key={ch.heading}
              className="border border-chalk/15 bg-chalk/[0.02] p-6 sm:p-7"
            >
              <p className="text-[10px] tracking-[0.18em] text-chalk/50 uppercase">
                0{idx + 1} · {app.name}
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-chalk">
                {ch.heading}
              </h2>
              <p className="mt-3 text-base leading-7 text-chalk/85">{ch.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-10 border-l border-amber/40 pl-5 font-display text-xl leading-8 text-chalk/80 italic">
          “{app.closing[lang]}”
        </p>

        <nav className="mt-12 border-t border-chalk/15 pt-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherApps.map((other) => (
              <Link
                key={other.slug}
                href={localizeHref(`/uygulamalar/${other.slug}`)}
                className="border border-chalk/15 px-4 py-3.5 transition-colors hover:border-amber/50"
              >
                <span className="text-[10px] tracking-[0.14em] text-amber/80 uppercase">
                  {other.statusLabel[lang]}
                </span>
                <p className="mt-1 font-display text-lg text-chalk">
                  {other.glyph} {other.name} →
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={localizeHref("/uygulamalar")}
              className="inline-block border border-chalk/35 px-6 py-3 font-display text-sm tracking-[0.14em] text-chalk uppercase transition-colors hover:border-amber hover:text-amber"
            >
              {ui.backToApps}
            </Link>
            <Link
              href={localizeHref("/")}
              className="inline-block border border-chalk/20 px-6 py-3 font-display text-sm tracking-[0.14em] text-chalk/75 uppercase transition-colors hover:border-chalk/45"
            >
              {t.back}
            </Link>
          </div>
        </nav>
      </main>
    </HallShell>
  );
}
