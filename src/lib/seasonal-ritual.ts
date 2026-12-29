import type { Lang } from "@/lib/copy";

export type SeasonalRitual = {
  id: string;
  href: string;
  image: string;
  badge: Record<Lang, string>;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
};

export const SEASONAL_RITUALS: readonly SeasonalRitual[] = [
  {
    id: "yule",
    href: "/witchcraft/balmumu-alevi-ve-isik-odagi",
    image: "/witchcraft/balmumu-alevi-ve-isik-odagi.jpg",
    badge: {
      tr: "KIŞ DÖNÜMÜ · YULE · WITCHCRAFT",
      en: "WINTER SOLSTICE · YULE · WITCHCRAFT",
      sv: "VINTERSOLSTÅNDET · YULE · WITCHCRAFT",
    },
    title: {
      tr: "Yule & Kış Nöbeti: Balmumu Alevi ve Işık Odağı",
      en: "Yule & Winter Watch: Beeswax Flame & Light Focus",
      sv: "Yule & Vintervaka: Bivaxlåga & Ljusfokus",
    },
    desc: {
      tr: "En uzun gecelerde evin odağını toplayan doğal balmumu alevi, sessiz nefes ve kış ışığı uygulaması.",
      en: "A natural beeswax flame practice to gather focus and hearth warmth during the longest winter nights.",
      sv: "En naturlig bivaxlåga för fokus och värme under årets längsta vinternätter.",
    },
  },
  {
    id: "imbolc",
    href: "/witchcraft/ocak-simyasi-ekmek-tuz-bal",
    image: "/witchcraft/ocak-simyasi-ekmek-tuz-bal.jpg",
    badge: {
      tr: "GEÇ KIŞ · IMBOLC · WITCHCRAFT",
      en: "LATE WINTER · IMBOLC · WITCHCRAFT",
      sv: "SENVINTER · IMBOLC · WITCHCRAFT",
    },
    title: {
      tr: "Ocak Simyası: Ekmek, Tuz ve Bal Geleneği",
      en: "Hearth Alchemy: Bread, Salt & Honey Tradition",
      sv: "Härdalkemi: Bröd, Salt & Honung",
    },
    desc: {
      tr: "Baharın ilk eşiğinde evin bereketini, ekmeğini ve ocak düzenini onurlandıran sade hane ritüeli.",
      en: "A quiet domestic rite honoring hearth provision, bread, salt, and honey as winter begins to turn.",
      sv: "En stillsam husrit som hedrar härden, brödet, saltet och honungen när vintern vänder.",
    },
  },
  {
    id: "ostara",
    href: "/witchcraft/ay-bahcesi-tohum-ve-kok",
    image: "/witchcraft/ay-bahcesi-tohum-ve-kok.jpg",
    badge: {
      tr: "BAHAR EKİNOKSU · OSTARA · WITCHCRAFT",
      en: "SPRING EQUINOX · OSTARA · WITCHCRAFT",
      sv: "VÅRDAGJÄMNING · OSTARA · WITCHCRAFT",
    },
    title: {
      tr: "Ay Bahçesi: Tohum, Kök ve Ekim Döngüsü",
      en: "Moon Garden: Seed, Root & Planting Cycle",
      sv: "Månträdgård: Frö, Rot & Sådd",
    },
    desc: {
      tr: "Büyüyen Ay altında tohum, toprak ve niyet eşlemesi; bahar dengesi için geleneksel gözlem çalışması.",
      en: "Pairing seed, soil, and intention under the waxing Moon for the spring equinox balance.",
      sv: "Att förena frö, jord och avsikt under växande måne vid vårdagjämningen.",
    },
  },
  {
    id: "beltane",
    href: "/witchcraft/kir-ve-aktar",
    image: "/witchcraft/kir-aktar-botanik.jpg",
    badge: {
      tr: "GEÇ BAHAR · BELTANE · WITCHCRAFT",
      en: "LATE SPRING · BELTANE · WITCHCRAFT",
      sv: "SENVÅR · BELTANE · WITCHCRAFT",
    },
    title: {
      tr: "Kır ve Aktar: Yabani Botanik ve Hasat Etiği",
      en: "Meadow & Apothecary: Wild Botany & Harvest Ethics",
      sv: "Äng & Apotek: Vild Botanik & Skördeetik",
    },
    desc: {
      tr: "Canlanan flora içinde mevsimlik ot toplama, kurutma ve bölgesel bitki hafızasını koruma rehberi.",
      en: "Seasonal wildcrafting, drying practices, and ethical stewardship of regional medicinal flora.",
      sv: "Säsongsvis insamling, torkning och varsam vård av vilda växter.",
    },
  },
  {
    id: "litha",
    href: "/witchcraft/merhem-ve-gunes-infuzyonu",
    image: "/witchcraft/merhem-ve-gunes-infuzyonu.jpg",
    badge: {
      tr: "YAZ DÖNÜMÜ · LITHA · WITCHCRAFT",
      en: "SUMMER SOLSTICE · LITHA · WITCHCRAFT",
      sv: "SOMMARSOLSTÅND · LITHA · WITCHCRAFT",
    },
    title: {
      tr: "Güneş İnfüzyonu ve Geleneksel Merhem Yapımı",
      en: "Solar Infusion & Traditional Salve Making",
      sv: "Solinfusion & Traditionell Salvtillverkning",
    },
    desc: {
      tr: "Yaz güneşinin en güçlü olduğu günlerde zeytinyağı ve çiçeklerle klasik maserasyon hazırlığı.",
      en: "Classic solar maceration of summer blossoms in carrier oil during the peak of the solar year.",
      sv: "Klassisk solmaceration av sommarblommor i olja under solårets höjdpunkt.",
    },
  },
  {
    id: "lughnasadh",
    href: "/witchcraft/dokuz-kutsal-ot-lacnunga",
    image: "/witchcraft/dokuz-kutsal-ot-lacnunga.jpg",
    badge: {
      tr: "HASAT EŞİĞİ · LUGHNASADH · WITCHCRAFT",
      en: "FIRST HARVEST · LUGHNASADH · WITCHCRAFT",
      sv: "FÖRSTA SKÖRDEN · LUGHNASADH · WITCHCRAFT",
    },
    title: {
      tr: "Lacnunga ve Dokuz Kutsal Ot Geleneği",
      en: "The Lacnunga & Nine Herbs Charm",
      sv: "Lacnunga & De Nio Örternas Sång",
    },
    desc: {
      tr: "Erken Orta Çağ şifa metnindeki dokuz yabani bitki ve hasat dönemi koruma bilgeliği.",
      en: "The nine wild herbs recorded in the early medieval Lacnunga manuscript and harvest lore.",
      sv: "De nio vilda örterna ur den tidigmedeltida Lacnunga-handskriften.",
    },
  },
  {
    id: "mabon",
    href: "/witchcraft/dort-element-ve-ay",
    image: "/witchcraft/dort-element-ve-ay.jpg",
    badge: {
      tr: "SONBAHAR EKİNOKSU · MABON · WITCHCRAFT",
      en: "AUTUMN EQUINOX · MABON · WITCHCRAFT",
      sv: "HÖSTDAGJÄMNING · MABON · WITCHCRAFT",
    },
    title: {
      tr: "Dört Element Dengesi ve Ay Fazları",
      en: "Balance of the Four Elements & Lunar Phases",
      sv: "De Fyra Elementens Balans & Månfaser",
    },
    desc: {
      tr: "Gündüz ile gecenin yeniden eşitlendiği ekinoksta toprak, su, hava ve ateş muhasebesi.",
      en: "A seasonal reckoning of earth, water, air, and fire as light and dark stand equal again.",
      sv: "En säsongsvis balansgång mellan jord, vatten, luft och eld vid höstdagjämningen.",
    },
  },
  {
    id: "samhain",
    href: "/witchcraft/samhain-esik-ve-ata-ocagi",
    image: "/witchcraft/samhain-esik-ve-ata-ocagi.jpg",
    badge: {
      tr: "GÜZ EŞİĞİ · SAMHAIN · WITCHCRAFT",
      en: "ANCESTOR THRESHOLD · SAMHAIN · WITCHCRAFT",
      sv: "FÖRFÄDRENS TRÖSKEL · SAMHAIN · WITCHCRAFT",
    },
    title: {
      tr: "Samhain: Sessiz Ata Sofrası ve Eşik Ritüeli",
      en: "Samhain: The Dumb Supper & Threshold Rite",
      sv: "Samhain: Det Tysta Gästabudet & Tröskelriten",
    },
    desc: {
      tr: "Evde uygulanabilir geleneksel tuz-demir eşik koruması, pencere mumu ve 15 dakikalık sessiz sofra.",
      en: "Practical traditional hearth rite: salt-and-iron doorway warding, window candle, and the 15-minute silent table.",
      sv: "Praktisk traditionell härdrit: salt-och-järnskydd vid tröskeln, fönsterljus och 15 minuters tyst bord.",
    },
  },
];

export const DEFAULT_SEASONAL_RITUAL = SEASONAL_RITUALS[0];

export function getSeasonalRitual(date: Date): SeasonalRitual {
  const mmdd = (date.getMonth() + 1) * 100 + date.getDate();
  if (mmdd >= 1215 || mmdd <= 125) return SEASONAL_RITUALS[0]; // Yule
  if (mmdd >= 126 && mmdd <= 310) return SEASONAL_RITUALS[1]; // Imbolc
  if (mmdd >= 311 && mmdd <= 420) return SEASONAL_RITUALS[2]; // Ostara
  if (mmdd >= 421 && mmdd <= 610) return SEASONAL_RITUALS[3]; // Beltane
  if (mmdd >= 611 && mmdd <= 725) return SEASONAL_RITUALS[4]; // Litha
  if (mmdd >= 726 && mmdd <= 910) return SEASONAL_RITUALS[5]; // Lughnasadh
  if (mmdd >= 911 && mmdd <= 1020) return SEASONAL_RITUALS[6]; // Mabon
  return SEASONAL_RITUALS[7]; // Samhain
}
