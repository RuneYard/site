import type { Metadata } from "next";
import { AccountRoom } from "@/components/account-room";

export const metadata: Metadata = {
  title: "Hesabım — Giriş & Üyelik · RuneYard",
  description:
    "RuneYard web ve mobil ortak üyelik hesabı. Çalışma Defterim bulut senkronizasyonu, kayıtlı Doğum Mührü ve bülten tercihleri.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/hesap",
    languages: {
      tr: "/hesap",
      en: "/en/hesap",
      sv: "/sv/hesap",
      "x-default": "/hesap",
    },
  },
};

export default function HesapPage() {
  return <AccountRoom />;
}
