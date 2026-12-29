import type { Metadata } from "next";
import { ContactRoom } from "@/components/contact-room";

export const metadata: Metadata = {
  title: "İletişim & Ön Kayıt — RuneYard",
  description:
    "Akademi eğitimleri, bireysel astroloji danışmanlığı, Shopier atölye siparişleri ve uygulama desteği için WhatsApp, e-posta ve Instagram iletişim kanalları.",
  alternates: {
    canonical: "/iletisim",
    languages: {
      tr: "/iletisim",
      en: "/en/iletisim",
      sv: "/sv/iletisim",
      "x-default": "/iletisim",
    },
  },
};

export default function IletisimPage() {
  return <ContactRoom />;
}
