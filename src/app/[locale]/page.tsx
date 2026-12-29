import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/home-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "sv" }];
}

const HOME_META = {
  en: {
    title:
      "RuneYard — Mehmet Akdeniz · 24 Elder Futhark Runes, Classical Astrology & Ancient Traditions",
    description:
      "The digital winter hall of Mehmet Akdeniz: 24 Elder Futhark runes, interactive rune wheel & Galdr audio, classical astrology, Shamanism, Celtic Ogham, Mesopotamian tablets, and traditional herbal lore.",
    ogLocale: "en_US",
  },
  sv: {
    title:
      "RuneYard — Mehmet Akdeniz · 24 Elder Futhark-runor, Klassisk Astrologi & Forntida Traditioner",
    description:
      "Mehmet Akdeniz digitala vinterrum: 24 Elder Futhark-runor, interaktivt runhjul, Galdr-ljud, klassisk astrologi, schamanism, keltisk Ogham, Mesopotamien och traditionell örtkunskap.",
    ogLocale: "sv_SE",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en" && locale !== "sv") return {};
  const m = HOME_META[locale];
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        tr: "/",
        en: "/en",
        sv: "/sv",
        "x-default": "/",
      },
    },
    openGraph: {
      url: `https://www.runeyard.net/${locale}`,
      siteName: "RuneYard",
      title: m.title,
      description: m.description,
      locale: m.ogLocale,
      type: "website",
      images: [{ url: "/runes/hall.jpg", width: 1200, height: 675, alt: m.title }],
    },
  };
}

export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "sv") notFound();
  return <HomeView />;
}
