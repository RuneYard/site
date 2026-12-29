import type { Metadata } from "next";
import { PrivacyRoom } from "@/components/privacy-room";

export const metadata: Metadata = {
  title: "Gizlilik Politikası, KVKK ve Satış Koşulları — RuneYard",
  description:
    "runeyard.net gizlilik politikası, 6698 sayılı KVKK aydınlatma metni, çerez/yerel depolama, Shopier ödeme güvenliği ve yasal kültürel beyan.",
  alternates: {
    canonical: "/gizlilik",
    languages: {
      tr: "/gizlilik",
      en: "/en/gizlilik",
      sv: "/sv/gizlilik",
      "x-default": "/gizlilik",
    },
  },
};

export default function GizlilikPage() {
  return <PrivacyRoom />;
}
