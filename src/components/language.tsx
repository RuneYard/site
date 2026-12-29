"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { type Lang, text } from "@/lib/copy";

export const LOCALIZED_SECTIONS = new Set([
  "runler",
  "astroloji",
  "egitim",
  "shop",
  "uygulamalar",
  "gunluk",
  "sozluk",
  "saman",
  "kelt",
  "mezopotamya",
  "witchcraft",
  "hakkimda",
  "iletisim",
  "gizlilik",
  "hesap",
]);

function extractLocaleFromPathname(pathname: string | null): {
  locale: Lang | null;
  strippedPath: string;
} {
  if (!pathname) return { locale: null, strippedPath: "/" };
  if (pathname === "/en" || pathname === "/en/") {
    return { locale: "en", strippedPath: "/" };
  }
  if (pathname.startsWith("/en/")) {
    return { locale: "en", strippedPath: pathname.slice(3) || "/" };
  }
  if (pathname === "/sv" || pathname === "/sv/") {
    return { locale: "sv", strippedPath: "/" };
  }
  if (pathname.startsWith("/sv/")) {
    return { locale: "sv", strippedPath: pathname.slice(3) || "/" };
  }
  return { locale: null, strippedPath: pathname };
}

function canLocalizePath(strippedPath: string): boolean {
  if (strippedPath === "/" || strippedPath === "") return true;
  const parts = strippedPath.split("/").filter(Boolean);
  if (parts.length === 1 && LOCALIZED_SECTIONS.has(parts[0])) return true;
  if (parts.length === 2 && parts[0] === "runler") return true;
  return false;
}

type LanguageValue = {
  lang: Lang;
  choose: (lang: Lang) => void;
  localizeHref: (href: string) => string;
  t: ReturnType<typeof text>;
};

const LanguageContext = createContext<LanguageValue | null>(null);

const listeners = new Set<() => void>();

function readSaved(): Lang {
  try {
    const saved = window.localStorage.getItem("runeyard-lang");
    if (saved === "en" || saved === "sv" || saved === "tr") return saved;
  } catch {
    // ignore storage errors
  }
  return "tr";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Lang {
  return readSaved();
}

function getServerSnapshot(): Lang {
  return "tr";
}

function saveLanguage(next: Lang) {
  try {
    window.localStorage.setItem("runeyard-lang", next);
  } catch {
    // ignore storage errors
  }
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const storedLang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { locale: routeLocale, strippedPath } = extractLocaleFromPathname(pathname);

  const lang: Lang = routeLocale ?? storedLang;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function localizeHref(href: string): string {
    if (!href.startsWith("/") || href.startsWith("//")) return href;
    if (lang === "tr") return href;
    if (href === "/") return `/${lang}`;
    if (href.startsWith("/#")) return `/${lang}${href.slice(1)}`;
    if (canLocalizePath(href)) {
      return `/${lang}${href}`;
    }
    return href;
  }

  function choose(next: Lang) {
    saveLanguage(next);
    if (canLocalizePath(strippedPath)) {
      const target =
        next === "tr"
          ? strippedPath || "/"
          : strippedPath === "/"
            ? `/${next}`
            : `/${next}${strippedPath}`;
      if (target !== pathname) {
        router.push(target);
      }
    }
  }

  return (
    <LanguageContext.Provider value={{ lang, choose, localizeHref, t: text(lang) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("Language missing");
  return value;
}
