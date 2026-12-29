import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RuneDoor } from "@/components/rune-room";
import { runeBySlug, runes } from "@/content/runes";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of ["en", "sv"] as const) {
    for (const rune of runes) {
      params.push({ locale, slug: rune.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "sv") return {};
  const rune = runeBySlug(slug);
  if (!rune) return {};

  const title =
    locale === "sv"
      ? `${rune.glyph} ${rune.name} Runa — Betydelse & Egenskaper · Elder Futhark · RuneYard`
      : `${rune.glyph} ${rune.name} Rune Meaning, Symbol & Lore — Elder Futhark · RuneYard`;
  const description = rune.text[locale][0] ?? rune.subtitle[locale];

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/runler/${rune.slug}`,
      languages: {
        tr: `/runler/${rune.slug}`,
        en: `/en/runler/${rune.slug}`,
        sv: `/sv/runler/${rune.slug}`,
        "x-default": `/runler/${rune.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `https://www.runeyard.net/${locale}/runler/${rune.slug}`,
      type: "article",
      images: [{ url: rune.image, alt: `${rune.name} — RuneYard` }],
    },
  };
}

export default async function LocalizedRunePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "sv") notFound();
  const rune = runeBySlug(slug);
  if (!rune) notFound();
  return <RuneDoor slug={slug} />;
}
