import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutRoom } from "@/components/about-room";
import { AccountRoom } from "@/components/account-room";
import { AppsShelf } from "@/components/apps-shelf";
import { ContactRoom } from "@/components/contact-room";
import { DailyLoreHallView } from "@/components/daily-lore-room";
import { AstrologyRoom, EducationRoom } from "@/components/door-pages";
import { GlossaryRoomView } from "@/components/glossary-room";
import { PrivacyRoom } from "@/components/privacy-room";
import { RuneSheet } from "@/components/rune-room";
import { ShopRoom } from "@/components/shop-room";
import { TraditionRoom } from "@/components/tradition-room";

export const dynamicParams = false;

const SECTIONS = [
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
] as const;

type SectionKey = (typeof SECTIONS)[number];

export function generateStaticParams() {
  const params: Array<{ locale: string; section: string }> = [];
  for (const locale of ["en", "sv"] as const) {
    for (const section of SECTIONS) {
      params.push({ locale, section });
    }
  }
  return params;
}

const SECTION_META: Record<
  SectionKey,
  Record<"en" | "sv", { title: string; description: string }>
> = {
  runler: {
    en: {
      title: "24 Elder Futhark Runes, Meanings & Interactive Wheel — RuneYard",
      description:
        "Complete guide to the 24 Elder Futhark runes, the three Aettir, Galdr pronunciation audio, Three Norns rune cast, and phonetic name transliterator.",
    },
    sv: {
      title: "24 Elder Futhark-runor, Betydelser & Runhjul — RuneYard",
      description:
        "Komplett guide till de 24 runorna i äldre futharken, de tre ätterna, Galdr-ljud, runläggning och namnöversättare.",
    },
  },
  astroloji: {
    en: {
      title: "Classical Astrology Rooms & Sky Dispatches — RuneYard",
      description:
        "Twenty study rooms covering classical Hellenistic-Persian astrology, houses, sect, planetary hours, decans, and lunar dispatches.",
    },
    sv: {
      title: "Klassisk Astrologi & Himmelsnoter — RuneYard",
      description:
        "Tjugo studierum om klassisk hellenistisk astrologi, hus, sekt, planettimmar, dekaner och himmelsnoter.",
    },
  },
  egitim: {
    en: {
      title: "Academy & Live Zoom Courses — RuneYard",
      description:
        "Structured live cohorts in Occult Arts & Witchcraft, Shamanism, Rune Wisdom, and Hand/Face/Element Reading.",
    },
    sv: {
      title: "Akademi & Livekurser på Zoom — RuneYard",
      description:
        "Strukturerade kurser i ockulta konster & witchcraft, schamanism, runvisdom och elementläsning.",
    },
  },
  shop: {
    en: {
      title: "Workshop, e-Book & Consultations (Shopier) — RuneYard",
      description:
        "The Green Covenant e-Book, personally encoded botanical oils, herbal salts, elixirs, and individual consultations.",
    },
    sv: {
      title: "Ateljé, e-Bok & Konsultationer (Shopier) — RuneYard",
      description:
        "Det Gröna Förbundets e-bok, rituella oljor, örtsalter, elixir och individuella konsultationer.",
    },
  },
  uygulamalar: {
    en: {
      title: "Mobile Apps: Rune Yard, Moon Yard, Dream Yard, Witch Yard, RuneWords & Granhult — RuneYard",
      description:
        "Download all six official RuneYard mobile apps on Google Play and the App Store: Rune Yard, Moon Yard, Dream Yard, Witch Yard, RuneWords, and Granhult.",
    },
    sv: {
      title: "Mobilappar: Rune Yard, Moon Yard, Dream Yard, Witch Yard, RuneWords & Granhult — RuneYard",
      description:
        "Ladda ner alla sex officiella RuneYard-appar på Google Play och App Store: Rune Yard, Moon Yard, Dream Yard, Witch Yard, RuneWords och Granhult.",
    },
  },
  gunluk: {
    en: {
      title: "Daily Hearth Leaves · Chronicle of Ancient Lore — RuneYard",
      description:
        "Primary-source daily studies spanning Elder Futhark runes, Enki & the Abzu, Marduk's 50 Names, Altai hearth lore, and decans.",
    },
    sv: {
      title: "Dagliga Härdblad · Forntida Visdom — RuneYard",
      description:
        "Dagliga primärkällstudier om runor, Enki & Abzu, Marduks 50 namn och nordisk-altaisk tradition.",
    },
  },
  sozluk: {
    en: {
      title: "Lexicon of Ancient Terms & Etymologies — RuneYard",
      description:
        "Pronunciation, etymology, and definitions of ancient terms across Mesopotamia, Runes, Celtic Ogham, Shamanism, and Astrology.",
    },
    sv: {
      title: "Ordbok över Forntida Termer & Etymologi — RuneYard",
      description:
        "Uttal, ursprung och förklaringar av begrepp från Mesopotamien, runor, keltisk Ogham, schamanism och astrologi.",
    },
  },
  saman: {
    en: {
      title: "Shamanism Hall: Altai-Siberian Kam & Norse Seidr — RuneYard",
      description:
        "Three worlds cosmology, drum pulse resonator, 41-stone Kumalak oracle, dream compass, and ethnographic study rooms.",
    },
    sv: {
      title: "Schamanism: Altaj & Nordisk Sejd — RuneYard",
      description:
        "Tre världars kosmologi, trumresonator, Kumalak-orakel, drömkompass och etnografiska studierum.",
    },
  },
  kelt: {
    en: {
      title: "Celtic Hall & Ogham Tree Alphabet — RuneYard",
      description:
        "Twenty study rooms exploring the Ogham alphabet, sacred oak groves, and early Irish manuscript traditions.",
    },
    sv: {
      title: "Keltisk Sal & Ogham Trädalfabet — RuneYard",
      description:
        "Tjugo studierum om Oghams trädalfabet, heliga eklundar och tidigirländska källor.",
    },
  },
  mezopotamya: {
    en: {
      title: "Mesopotamia Hall: Enki, Marduk's 50 Names & MUL.APIN — RuneYard",
      description:
        "Twenty-five rooms exploring Sumerian and Babylonian cuneiform tablets, star catalogues, and the 50 Names of Marduk.",
    },
    sv: {
      title: "Mesopotamien: Enki, Marduks 50 Namn & MUL.APIN — RuneYard",
      description:
        "Tjugofem studierum om sumeriska och babyloniska kilskriftstavlor, stjärnkataloger och Marduks 50 namn.",
    },
  },
  witchcraft: {
    en: {
      title: "Witchcraft & The Green Covenant Herbarium — RuneYard",
      description:
        "Twenty-one rooms of traditional hearth craft, wild ethnobotany, seasonal thresholds, resins, and herbal folklore.",
    },
    sv: {
      title: "Witchcraft & Det Gröna Förbundets Herbarium — RuneYard",
      description:
        "Tjugoett rum om traditionell härdkunskap, vild etnobotanik, årshjulet och hartser.",
    },
  },
  hakkimda: {
    en: {
      title: "About Mehmet Akdeniz — RuneYard",
      description:
        "Researcher, teacher, and founder of RuneYard. Primary-source methodology across runes, classical astrology, and ancient traditions.",
    },
    sv: {
      title: "Om Mehmet Akdeniz — RuneYard",
      description:
        "Forskare, lärare och grundare av RuneYard. Källkritisk metod inom runor, astrologi och forntida traditioner.",
    },
  },
  iletisim: {
    en: {
      title: "Contact & Registration — RuneYard",
      description:
        "Direct contact channels for Academy courses, consultations, workshop orders, and mobile app support.",
    },
    sv: {
      title: "Kontakt & Anmälan — RuneYard",
      description:
        "Direktkontakt för kurser, konsultationer, ateljébeställningar och appsupport.",
    },
  },
  gizlilik: {
    en: {
      title: "Privacy Policy, GDPR & Terms — RuneYard",
      description:
        "Privacy notice, localStorage transparency, Shopier payment security, and cultural/non-medical terms for runeyard.net.",
    },
    sv: {
      title: "Integritetspolicy, GDPR & Villkor — RuneYard",
      description:
        "Integritetspolicy, lokal lagring, Shopier-betalning och villkor för runeyard.net.",
    },
  },
  hesap: {
    en: {
      title: "My Account — Sign In & Membership · RuneYard",
      description:
        "Shared web & mobile RuneYard account for cloud Study Book sync, saved Birth Seal, and dispatch preferences.",
    },
    sv: {
      title: "Mitt Konto — Logga In · RuneYard",
      description:
        "Delat webb- och mobilkonto för molnsynkad Studiebok, sparat födelsesigill och nyhetsbrev.",
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}): Promise<Metadata> {
  const { locale, section } = await params;
  if ((locale !== "en" && locale !== "sv") || !SECTIONS.includes(section as SectionKey)) {
    return {};
  }
  const meta = SECTION_META[section as SectionKey][locale];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}/${section}`,
      languages: {
        tr: `/${section}`,
        en: `/en/${section}`,
        sv: `/sv/${section}`,
        "x-default": `/${section}`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://www.runeyard.net/${locale}/${section}`,
      type: "website",
    },
  };
}

export default async function LocalizedSectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section } = await params;
  if ((locale !== "en" && locale !== "sv") || !SECTIONS.includes(section as SectionKey)) {
    notFound();
  }

  switch (section as SectionKey) {
    case "runler":
      return <RuneSheet />;
    case "astroloji":
      return <AstrologyRoom />;
    case "egitim":
      return <EducationRoom />;
    case "shop":
      return <ShopRoom />;
    case "uygulamalar":
      return <AppsShelf />;
    case "gunluk":
      return <DailyLoreHallView />;
    case "sozluk":
      return <GlossaryRoomView />;
    case "saman":
      return <TraditionRoom slug="saman" />;
    case "kelt":
      return <TraditionRoom slug="kelt" />;
    case "mezopotamya":
      return <TraditionRoom slug="mezopotamya" />;
    case "witchcraft":
      return <TraditionRoom slug="witchcraft" />;
    case "hakkimda":
      return <AboutRoom />;
    case "iletisim":
      return <ContactRoom />;
    case "gizlilik":
      return <PrivacyRoom />;
    case "hesap":
      return <AccountRoom />;
  }
}
