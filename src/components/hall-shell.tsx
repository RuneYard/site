"use client";

import { User } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { languageLabel, languages, type Lang } from "@/lib/copy";
import { useAuth } from "@/components/auth-provider";
import { HearthAmbienceButton } from "@/components/hearth-ambience";
import { useLanguage } from "@/components/language";
import { CandlelightToggle, ReadingProgressBar } from "@/components/reading-comfort";
import { RoomSearch } from "@/components/room-search";
import { SavedSealsDrawer } from "@/components/saved-seals";

const SHORT_LANG: Record<Lang, string> = {
  tr: "TR",
  en: "EN",
  sv: "SV",
};

const FOOTER_LINKS = {
  tr: [
    { href: "/hakkimda", label: "Hakkımda" },
    { href: "/hesap", label: "Hesabım" },
    { href: "/iletisim", label: "İletişim" },
    { href: "/gizlilik", label: "Gizlilik & KVKK" },
    { href: "/egitim", label: "Akademi" },
    { href: "/shop", label: "Atölye & Shop" },
    { href: "/uygulamalar", label: "Uygulamalar" },
  ],
  en: [
    { href: "/hakkimda", label: "About" },
    { href: "/hesap", label: "Account" },
    { href: "/iletisim", label: "Contact" },
    { href: "/gizlilik", label: "Privacy & Terms" },
    { href: "/egitim", label: "Academy" },
    { href: "/shop", label: "Workshop & Shop" },
    { href: "/uygulamalar", label: "Apps" },
  ],
  sv: [
    { href: "/hakkimda", label: "Om" },
    { href: "/hesap", label: "Konto" },
    { href: "/iletisim", label: "Kontakt" },
    { href: "/gizlilik", label: "Integritet & Villkor" },
    { href: "/egitim", label: "Akademi" },
    { href: "/shop", label: "Ateljé & Shop" },
    { href: "/uygulamalar", label: "Appar" },
  ],
} as const;

export function HallShell({ children }: { children: React.ReactNode }) {
  const { lang, choose, localizeHref, t } = useLanguage();
  const { user, profile } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const accountLabel = user
    ? lang === "en"
      ? "Account"
      : lang === "sv"
        ? "Konto"
        : "Hesabım"
    : lang === "en"
      ? "Sign In"
      : lang === "sv"
        ? "Logga In"
        : "Giriş";

  function isNavActive(href: string) {
    const localized = localizeHref(href);
    return (
      pathname === href ||
      pathname === localized ||
      (!href.startsWith("/#") &&
        (pathname?.startsWith(`${href}/`) || pathname?.startsWith(`${localized}/`)))
    );
  }

  return (
    <div className="wet-slate min-h-full overflow-x-clip text-chalk">
      <ReadingProgressBar />
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-chalk"
      >
        {t.skip}
      </a>
      <header className="wet-ink bronze-hairline sticky top-0 z-40 bg-ink/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 lg:px-8">
          <Link
            href={localizeHref("/")}
            className="flex min-w-0 shrink-0 flex-col"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="truncate font-display text-base leading-none font-medium tracking-[0.04em] text-chalk sm:text-xl">
              Mehmet Akdeniz
            </span>
            <span className="mt-1 text-[9px] tracking-[0.2em] text-chalk/60 uppercase">
              runeyard.net
            </span>
          </Link>

          {/* Desktop Navigation — strictly single-line */}
          <nav className="hidden xl:flex flex-nowrap items-center gap-0.5 whitespace-nowrap">
            {t.nav.map((item) => {
              const isActive = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={localizeHref(item.href)}
                  className={`shrink-0 px-2 py-1.5 text-[11px] tracking-[0.1em] uppercase transition-colors ${
                    isActive
                      ? "border-b border-amber/60 font-medium text-amber"
                      : "text-chalk/72 hover:text-chalk"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls — uniform h-8, zero wrapping */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <RoomSearch />

            <div className="hidden md:flex items-center gap-1.5">
              <HearthAmbienceButton compact />
              <CandlelightToggle compact />
              <SavedSealsDrawer compact />
              <Link
                href={localizeHref("/hesap")}
                title={user ? `${accountLabel}: ${profile?.isim || user.email}` : accountLabel}
                aria-label={accountLabel}
                className={`relative flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap border px-2.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
                  user
                    ? "border-amber/60 bg-amber/15 text-amber hover:bg-amber hover:text-ink"
                    : "border-chalk/20 bg-chalk/[0.03] text-chalk/80 hover:border-amber/50 hover:text-amber"
                }`}
              >
                <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden 2xl:inline">{accountLabel}</span>
                {user && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-amber 2xl:hidden"
                  />
                )}
              </Link>
            </div>

            <div
              className="flex h-8 shrink-0 items-center gap-0.5 border border-chalk/15 bg-black/35 px-1"
              role="group"
              aria-label={languageLabel[lang]}
            >
              {languages.map((code) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  title={languageLabel[code]}
                  aria-label={languageLabel[code]}
                  aria-pressed={lang === code}
                  onClick={() => choose(code)}
                  className={`px-1.5 py-0.5 text-[10px] tracking-[0.08em] whitespace-nowrap transition-colors ${
                    lang === code
                      ? "font-semibold text-amber"
                      : "text-chalk/50 hover:text-chalk"
                  }`}
                >
                  {SHORT_LANG[code]}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={lang === "en" ? "Menu" : lang === "sv" ? "Meny" : "Menü"}
              className="flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap border border-chalk/25 bg-black/40 px-2.5 text-[11px] tracking-[0.1em] text-chalk uppercase hover:border-amber/60 xl:hidden"
            >
              <span aria-hidden className="text-sm leading-none">
                {mobileMenuOpen ? "✕" : "☰"}
              </span>
              <span className="hidden sm:inline">
                {lang === "en" ? "Menu" : lang === "sv" ? "Meny" : "Menü"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Quick-Jump Horizontal Pill Bar */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-chalk/10 bg-black/35 px-3 py-2 sm:px-6 xl:hidden">
          {t.nav.map((item) => {
            const isActive = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={localizeHref(item.href)}
                onClick={() => setMobileMenuOpen(false)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] tracking-[0.1em] uppercase transition-colors ${
                  isActive
                    ? "border-amber bg-amber/15 font-medium text-amber"
                    : "border-chalk/15 bg-ink/80 text-chalk/75 hover:border-chalk/40 hover:text-chalk"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Expandable Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-chalk/20 bg-ink/98 px-4 py-5 shadow-2xl xl:hidden">
            <div className="mx-auto max-w-lg space-y-5">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-amber/80 uppercase">
                  {lang === "en"
                    ? "Halls & Archives"
                    : lang === "sv"
                      ? "Hallar & Arkiv"
                      : "Salonlar & Külliyat"}
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {t.nav.map((item) => {
                    const isActive = isNavActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={localizeHref(item.href)}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between border px-3.5 py-2.5 text-xs tracking-[0.1em] uppercase ${
                          isActive
                            ? "border-amber bg-amber/15 font-medium text-amber"
                            : "border-chalk/15 bg-black/40 text-chalk/85 hover:border-chalk/40"
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        <span aria-hidden className="text-chalk/40">
                          →
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-chalk/15 pt-4">
                <p className="mb-2.5 text-[10px] tracking-[0.2em] text-chalk/55 uppercase">
                  {lang === "en"
                    ? "Reading Atmosphere & Saved Seals"
                    : lang === "sv"
                      ? "Läsatmosfär & Sparade Sigill"
                      : "Okuma Atmosferi & Kayıtlı Mühürler"}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <HearthAmbienceButton />
                  <CandlelightToggle />
                  <SavedSealsDrawer />
                  <Link
                    href={localizeHref("/hesap")}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap border px-2.5 text-[11px] tracking-[0.12em] uppercase transition-colors ${
                      user
                        ? "border-amber/60 bg-amber/15 text-amber"
                        : "border-chalk/25 bg-black/40 text-chalk/85 hover:border-amber hover:text-amber"
                    }`}
                  >
                    <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {user ? `${accountLabel} · ${profile?.isim || user.email.split("@")[0]}` : accountLabel}
                    </span>
                  </Link>
                </div>
              </div>

              <div className="border-t border-chalk/15 pt-4">
                <p className="mb-2 text-[10px] tracking-[0.2em] text-chalk/55 uppercase">
                  {lang === "en" ? "Language" : lang === "sv" ? "Språk" : "Dil"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {languages.map((code) => (
                    <button
                      key={code}
                      type="button"
                      lang={code}
                      onClick={() => {
                        choose(code);
                        setMobileMenuOpen(false);
                      }}
                      className={`border px-3 py-1.5 text-xs transition-colors ${
                        lang === code
                          ? "border-amber bg-amber/20 font-medium text-amber"
                          : "border-chalk/20 bg-black/40 text-chalk/75 hover:border-chalk/45"
                      }`}
                    >
                      {languageLabel[code]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {children}

      <footer className="wet-ink border-t border-chalk/10 px-4 py-8 text-center sm:px-8">
        <div className="mx-auto max-w-4xl space-y-4">
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] tracking-[0.14em] text-chalk/70 uppercase"
          >
            {FOOTER_LINKS[lang].map((item) => (
              <Link
                key={item.href}
                href={localizeHref(item.href)}
                className="transition-colors hover:text-amber"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="text-[10px] tracking-[0.1em] text-chalk/60">
            Mehmet Akdeniz · runeyard.net ·{" "}
            <a
              href="https://instagram.com/runeyard_"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber"
            >
              @runeyard_
            </a>{" "}
            ·{" "}
            <a
              href="https://wa.me/905455642164"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber"
            >
              WhatsApp
            </a>{" "}
            ·{" "}
            <a href="mailto:runeyard@gmail.com" className="hover:text-amber">
              runeyard@gmail.com
            </a>
          </p>

          <p className="text-[10px] leading-4 tracking-[0.04em] text-chalk/45">
            {lang === "en"
              ? "Legal & Cultural Notice: All content on RuneYard is presented strictly within the scope of cultural history, mythology, folklore, ethnobotany, and symbolic studies; it does not constitute medical diagnosis or treatment, psychological, legal, or financial advice, nor any guarantee of future events."
              : lang === "sv"
                ? "Juridisk & Kulturell Notis: Allt innehåll på RuneYard presenteras uteslutande inom ramen för kulturhistoria, mytologi, folklore, etnobotanik och symbolstudier; det utgör inte medicinsk diagnos eller behandling, psykologisk, juridisk eller finansiell rådgivning och inte heller några löften om framtida händelser."
                : "Yasal ve Kültürel Beyan: RuneYard’da yer alan tüm metin, sembol ve araçlar kültür tarihi, mitoloji, folklor (halkbilimi), etnobotanik ve arketipsel sembol dili araştırması kapsamındadır; tıbbi teşhis veya tedavi (1219 S.K.), psikolojik, hukuki ya da finansal danışmanlık veya kesin gelecek vaadi niteliği taşımaz."}
          </p>
        </div>
      </footer>
    </div>
  );
}
