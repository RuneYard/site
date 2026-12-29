import type { Metadata } from "next";
import { AppsShelf } from "@/components/apps-shelf";

export const metadata: Metadata = {
  title: "Uygulamalar — Rune Yard, Moon Yard, Dream Yard, Witch Yard, RuneWords & Granhult · RuneYard",
  description:
    "Mehmet Akdeniz tarafından geliştirilen resmi RuneYard mobil uygulamaları: Rune Yard (iOS & Android), Moon Yard (Android), Dream Yard (iOS & Android), Witch Yard (Android), RuneWords (iOS & Android) ve Granhult: The Gate Watch (iOS & Android).",
  alternates: {
    canonical: "/uygulamalar",
    languages: {
      tr: "/uygulamalar",
      en: "/en/uygulamalar",
      sv: "/sv/uygulamalar",
      "x-default": "/uygulamalar",
    },
  },
  openGraph: {
    title: "RuneYard Mobil Uygulamaları — App Store & Google Play",
    description:
      "Rune Yard, Moon Yard, Dream Yard, Witch Yard, RuneWords ve Granhult uygulamalarını resmi mağazalardan indirin.",
    url: "https://www.runeyard.net/uygulamalar",
    type: "website",
    images: [{ url: "/apps/runeyard.jpg", width: 800, height: 600, alt: "RuneYard Uygulamaları" }],
  },
};

export default function UygulamalarPage() {
  return <AppsShelf />;
}
