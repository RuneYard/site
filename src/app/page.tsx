import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      tr: "/",
      en: "/en",
      sv: "/sv",
      "x-default": "/",
    },
  },
};

export default function Home() {
  return <HomeView />;
}
