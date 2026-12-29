"use client";

import { Mail, Check } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useAuth } from "@/components/auth-provider";
import { useLanguage } from "@/components/language";

const STORAGE_KEY = "runeyard_newsletter_v1";
const NL_EVENT = "runeyard-newsletter-change";

function subscribeNewsletter(onChange: () => void) {
  window.addEventListener(NL_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(NL_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getNewsletterSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

const UI = {
  tr: {
    badge: "KIŞ ODASI BÜLTENİ · AYLIK & DOLUNAY NOTLARI",
    title: "Gökyüzü, Rün ve Yeni Dönem Mektupları",
    body: "Dolunay ve Yeniay geçişlerini, Akademi’nin yeni dönem açılışlarını ve Moon Yard / Dream Yard / RuneWords çıkış duyurularını gürültüsüz, ayda birkaç e-posta ile doğrudan gelen kutuna al.",
    namePlaceholder: "Adın (isteğe bağlı)",
    emailPlaceholder: "ornek@eposta.com",
    interestLabel: "İlgi alanı",
    interests: {
      sky: "Gökyüzü & Rün Notları",
      academy: "Akademi & Canlı Eğitimler",
      apps: "Yeni Mobil Uygulamalar",
    },
    submitBtn: "Bültene Katıl",
    submitting: "Kaydediliyor…",
    consentPrefix: "Katılarak ",
    consentLink: "Gizlilik Politikası ve KVKK metnini",
    consentSuffix: " kabul etmiş olursun.",
    successTitle: "Kış Odası mektup listesine kaydın alındı.",
    successNote: "Yeni gökyüzü notları, Akademi dönemleri ve uygulama duyurularında haberleşmek üzere.",
    resetBtn: "Farklı bir e-posta kaydet",
  },
  en: {
    badge: "WINTER HALL DISPATCH · LUNAR & RUNIC LETTERS",
    title: "Sky Notes, Runes & New Cohort Announcements",
    body: "Receive Full Moon and New Moon dispatches, Academy enrollment openings, and launch notes for Moon Yard, Dream Yard, and RuneWords—quietly, just a few letters a month.",
    namePlaceholder: "Your name (optional)",
    emailPlaceholder: "you@example.com",
    interestLabel: "Primary interest",
    interests: {
      sky: "Sky & Rune Dispatches",
      academy: "Academy & Live Courses",
      apps: "Upcoming Mobile Apps",
    },
    submitBtn: "Join Dispatch",
    submitting: "Subscribing…",
    consentPrefix: "By subscribing you agree to the ",
    consentLink: "Privacy Policy & Terms",
    consentSuffix: ".",
    successTitle: "You are on the Winter Hall dispatch list.",
    successNote: "We will write when major sky thresholds, Academy cohorts, or app releases open.",
    resetBtn: "Register another email",
  },
  sv: {
    badge: "VINTERRUMMETS BREV · MÅN- & RUNNOTISER",
    title: "Himmelsnoter, Runor & Nya Kursomgångar",
    body: "Få fullmåne- och nymånebrev, kursstarter för Akademin och lanseringsnyheter för Moon Yard, Dream Yard och RuneWords direkt i inkorgen.",
    namePlaceholder: "Ditt namn (valfritt)",
    emailPlaceholder: "du@exempel.se",
    interestLabel: "Intresseområde",
    interests: {
      sky: "Himmel & Runnotiser",
      academy: "Akademi & Livekurser",
      apps: "Kommande Mobilappar",
    },
    submitBtn: "Prenumerera",
    submitting: "Sparar…",
    consentPrefix: "Genom att gå med godkänner du ",
    consentLink: "Integritetspolicy & Villkor",
    consentSuffix: ".",
    successTitle: "Du står nu på Vinterrummets brevlista.",
    successNote: "Vi hör av oss vid större himmelsskiften, kursstarter och applanseringar.",
    resetBtn: "Ange en annan e-postadress",
  },
} as const;

export function NewsletterHearth() {
  const { lang, localizeHref } = useLanguage();
  const { user, profile, refresh } = useAuth();
  const ui = UI[lang];

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [interest, setInterest] = useState<"sky" | "academy" | "apps">("sky");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const savedLocalEmail = useSyncExternalStore(subscribeNewsletter, getNewsletterSnapshot, () => null);
  const savedEmail =
    user && profile?.bultenOnayi
      ? user.email
      : savedLocalEmail;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const res = await fetch("/api/bulten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user ? user.email : email,
          name: name || profile?.isim || "",
          interest,
          lang,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Bir hata oluştu.");
        return;
      }
      const clean = (user ? user.email : email).trim().toLowerCase();
      try {
        window.localStorage.setItem(STORAGE_KEY, clean);
        window.dispatchEvent(new Event(NL_EVENT));
      } catch {
        // ignore
      }
      if (user) void refresh();
    } catch {
      setError(
        lang === "en"
          ? "Could not submit right now. Please try again."
          : lang === "sv"
            ? "Det gick inte att spara just nu. Försök igen."
            : "Şu an kaydedilemedi. Lütfen tekrar deneyin.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      id="bulten"
      aria-label={ui.title}
      className="card-slate mt-8 border border-amber/30 p-5 sm:p-8"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-amber uppercase">
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{ui.badge}</span>
          </span>
          <h2 className="mt-2 font-display text-2xl font-medium text-chalk sm:text-3xl">
            {ui.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-chalk/75">
            {ui.body}
          </p>
        </div>

        <div className="lg:col-span-6">
          {savedEmail ? (
            <div className="border border-amber/40 bg-amber/10 p-5">
              <div className="flex items-center gap-2 text-amber">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <p className="font-display text-xl font-medium">
                  {ui.successTitle}
                </p>
              </div>
              <p className="mt-2 text-xs leading-6 text-chalk/80">
                {ui.successNote} <span className="text-amber">{savedEmail}</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                {user ? (
                  <Link
                    href={localizeHref("/hesap")}
                    className="text-[10px] tracking-[0.14em] text-amber uppercase underline underline-offset-4 hover:text-chalk"
                  >
                    {lang === "en"
                      ? "Manage preferences in Account →"
                      : lang === "sv"
                        ? "Hantera i Konto →"
                        : "Hesabımda tercihleri yönet →"}
                  </Link>
                ) : (
                  <>
                    <Link
                      href={`${localizeHref("/hesap")}?tab=register`}
                      className="text-[10px] tracking-[0.14em] text-amber uppercase underline underline-offset-4 hover:text-chalk"
                    >
                      {lang === "en"
                        ? "Create full cloud account →"
                        : lang === "sv"
                          ? "Skapa molnkonto →"
                          : "Bulut üyelik hesabı aç →"}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setEmail("");
                        try {
                          window.localStorage.removeItem(STORAGE_KEY);
                          window.dispatchEvent(new Event(NL_EVENT));
                        } catch {
                          // ignore
                        }
                      }}
                      className="text-[10px] tracking-[0.14em] text-chalk/60 uppercase underline underline-offset-4 hover:text-amber"
                    >
                      {ui.resetBtn}
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={ui.namePlaceholder}
                  aria-label={ui.namePlaceholder}
                  className="h-10 w-full min-w-0 border border-chalk/20 bg-black/50 px-3 text-sm text-chalk placeholder:text-chalk/40 focus:border-amber focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={ui.emailPlaceholder}
                  aria-label={ui.emailPlaceholder}
                  className="h-10 w-full min-w-0 border border-amber/35 bg-black/55 px-3 text-sm text-chalk placeholder:text-chalk/40 focus:border-amber focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label={ui.interestLabel}>
                  {(["sky", "academy", "apps"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setInterest(k)}
                      className={`border px-2.5 py-1 text-[10px] tracking-[0.1em] uppercase transition-colors ${
                        interest === k
                          ? "border-amber bg-amber/20 text-amber"
                          : "border-chalk/15 bg-black/35 text-chalk/65 hover:border-chalk/40"
                      }`}
                    >
                      {ui.interests[k]}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={pending}
                  className="h-10 shrink-0 whitespace-nowrap border border-[#e5be73] bg-[#d4a857] px-5 font-display text-xs font-bold tracking-[0.16em] text-[#141a1c] uppercase transition hover:bg-[#e5be73] disabled:opacity-60"
                >
                  {pending ? ui.submitting : ui.submitBtn}
                </button>
              </div>

              {error ? (
                <p className="text-xs text-amber">{error}</p>
              ) : null}

              <p className="text-[10px] leading-5 text-chalk/50">
                {ui.consentPrefix}
                <Link
                  href={localizeHref("/gizlilik")}
                  className="underline decoration-chalk/30 underline-offset-2 hover:text-amber"
                >
                  {ui.consentLink}
                </Link>
                {ui.consentSuffix}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
