import type { Metadata } from "next";
import { AboutRoom } from "@/components/about-room";

const siteUrl = "https://www.runeyard.net";

export const metadata: Metadata = {
  title: "Hakkımda — Mehmet Akdeniz · RuneYard",
  description:
    "Araştırmacı ve eğitmen Mehmet Akdeniz hakkında. RuneYard’ın birincil kaynak odaklı rün, astroloji, şamanizm, Kelt Ogham, Mezopotamya ve etnobotanik çalışma disiplini.",
  alternates: {
    canonical: "/hakkimda",
    languages: {
      tr: "/hakkimda",
      en: "/en/hakkimda",
      sv: "/sv/hakkimda",
      "x-default": "/hakkimda",
    },
  },
  openGraph: {
    title: "Hakkımda — Mehmet Akdeniz · RuneYard",
    description:
      "RuneYard’ın kurucusu Mehmet Akdeniz’in hikâyesi, kaynak metodolojisi, Akademi eğitimleri ve araştırma alanları.",
    url: `${siteUrl}/hakkimda`,
    type: "profile",
    images: [{ url: "/portrait/mehmet-sea.jpg", width: 1200, height: 1500, alt: "Mehmet Akdeniz" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Mehmet Akdeniz",
    url: siteUrl,
    image: `${siteUrl}/portrait/mehmet-sea.jpg`,
    jobTitle: "Araştırmacı & Eğitmen",
    sameAs: ["https://instagram.com/runeyard_", "https://www.shopier.com/runeyard"],
  },
};

export default function HakkimdaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutRoom />
    </>
  );
}
