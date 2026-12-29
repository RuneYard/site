"use client";

import {
  CheckCircle2,
  Cloud,
  Download,
  LogOut,
  Mail,
  ShieldAlert,
  Star,
  Trash2,
  User,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { HallShell } from "@/components/hall-shell";
import { useLanguage } from "@/components/language";
import { toggleSavedSeal } from "@/components/saved-seals";
import { runes } from "@/content/runes";
import { parseBirthDateString } from "@/lib/birth-date";
import {
  signInWithProvider,
  type SocialProviderName,
} from "@/lib/firebase-client";
import type { Lang } from "@/lib/copy";

function GoogleMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.92.62-2.09.98-3.47.98-2.67 0-4.93-1.8-5.74-4.22H2.85v2.64A10 10 0 0 0 12 22Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M6.26 13.73a6.03 6.03 0 0 1 0-3.46V7.63H2.85a10 10 0 0 0 0 8.74l3.41-2.64Z"
        fill="currentColor"
        opacity="0.58"
      />
      <path
        d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.99 14.76 2 12 2A10 10 0 0 0 2.85 7.63l3.41 2.64C7.07 7.85 9.33 6.05 12 6.05Z"
        fill="currentColor"
        opacity="0.82"
      />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M16.36 12.78c.02 2.38 2.09 3.17 2.11 3.18-.02.06-.33 1.13-1.09 2.24-.66.96-1.35 1.92-2.42 1.94-1.06.02-1.4-.63-2.61-.63-1.22 0-1.59.61-2.59.65-1.04.04-1.83-1.04-2.5-2-1.36-1.97-2.4-5.56-1-7.98.69-1.2 1.93-1.96 3.27-1.98 1.02-.02 1.99.69 2.61.69.62 0 1.79-.85 3.02-.72.51.02 1.96.21 2.89 1.56-.07.05-1.72 1-1.7 2.98v.07ZM14.43 6.67c.55-.67.92-1.6.82-2.53-.8.03-1.76.53-2.33 1.2-.51.59-.96 1.54-.84 2.45.89.07 1.8-.45 2.35-1.12Z" />
    </svg>
  );
}

function translateSocialError(
  code: string | undefined,
  fallback: string,
  lang: Lang,
  provider: SocialProviderName,
): string {
  if (code === "auth/popup-blocked") {
    return lang === "en"
      ? "The sign-in popup was blocked by your browser. Please allow popups for this site and try again."
      : lang === "sv"
        ? "Inloggningsfönstret blockerades av webbläsaren. Tillåt popup-fönster och försök igen."
        : "Giriş penceresi tarayıcı tarafından engellendi. Lütfen açılır pencerelere izin verip tekrar deneyin.";
  }
  if (code === "auth/unauthorized-domain") {
    return lang === "en"
      ? "This domain is not yet authorized in Firebase Authentication. Add runeyard.net and www.runeyard.net to Authorized Domains."
      : lang === "sv"
        ? "Den här domänen är ännu inte godkänd i Firebase Authentication. Lägg till runeyard.net i godkända domäner."
        : "Bu alan adı Firebase Authentication ayarlarında henüz yetkili değil. Firebase Console üzerinden runeyard.net ve www.runeyard.net adreslerini yetkili alan adlarına ekleyin.";
  }
  if (code === "auth/operation-not-allowed") {
    if (provider === "apple") {
      return lang === "en"
        ? "Apple Sign-In works natively in the iOS app. Web Sign-In requires enabling Apple OAuth code flow (Services ID and .p8 key) in Firebase Console."
        : lang === "sv"
          ? "Apple-inloggning fungerar i iOS-appen. Webb-inloggning kräver att OAuth-kodflödet aktiveras i Firebase Console."
          : "Apple ile giriş iOS uygulamasında aktif olarak çalışıyor. Web üzerinden Apple girişi için Firebase Console'da OAuth code flow (Services ID ve .p8 anahtarı) etkinleştirilmelidir.";
    }
    return lang === "en"
      ? "This sign-in provider is not enabled yet in Firebase Console."
      : lang === "sv"
        ? "Den här inloggningsmetoden är ännu inte aktiverad i Firebase Console."
        : "Bu giriş yöntemi Firebase Console üzerinde henüz etkinleştirilmemiş.";
  }
  if (code === "auth/network-request-failed") {
    return lang === "en"
      ? "Network error while contacting authentication service. Please try again."
      : lang === "sv"
        ? "Nätverksfel vid inloggning. Försök igen."
        : "Kimlik doğrulama servisine bağlanırken ağ hatası oluştu. Lütfen tekrar deneyin.";
  }
  if (code === "auth/account-exists-with-different-credential") {
    return lang === "en"
      ? "An account already exists with this email using a different sign-in method."
      : lang === "sv"
        ? "Det finns redan ett konto med denna e-postadress via en annan inloggningsmetod."
        : "Bu e-posta adresi farklı bir giriş yöntemiyle zaten kayıtlı.";
  }
  return fallback || (
    lang === "en"
      ? "Could not complete social sign-in. Please try again."
      : lang === "sv"
        ? "Kunde inte slutföra inloggningen. Försök igen."
        : "Sosyal giriş tamamlanamadı. Lütfen tekrar deneyin."
  );
}

type AuthTab = "login" | "register" | "reset";

function findBirthRuneQuick(month: number, day: number) {
  const mmdd = month * 100 + day;
  const spans = [
    { start: 629, end: 713, slug: "fehu" },
    { start: 714, end: 728, slug: "uruz" },
    { start: 729, end: 812, slug: "thurisaz" },
    { start: 813, end: 828, slug: "ansuz" },
    { start: 829, end: 912, slug: "raidho" },
    { start: 913, end: 927, slug: "kenaz" },
    { start: 928, end: 1012, slug: "gebo" },
    { start: 1013, end: 1027, slug: "wunjo" },
    { start: 1028, end: 1112, slug: "hagalaz" },
    { start: 1113, end: 1127, slug: "nauthiz" },
    { start: 1128, end: 1212, slug: "isa" },
    { start: 1213, end: 1227, slug: "jera" },
    { start: 1228, end: 112, slug: "eihwaz" },
    { start: 113, end: 127, slug: "perthro" },
    { start: 128, end: 212, slug: "algiz" },
    { start: 213, end: 226, slug: "sowilo" },
    { start: 227, end: 313, slug: "tiwaz" },
    { start: 314, end: 329, slug: "berkano" },
    { start: 330, end: 413, slug: "ehwaz" },
    { start: 414, end: 428, slug: "mannaz" },
    { start: 429, end: 513, slug: "laguz" },
    { start: 514, end: 528, slug: "ingwaz" },
    { start: 529, end: 613, slug: "dagaz" },
    { start: 614, end: 628, slug: "othala" },
  ];
  const hit = spans.find((s) =>
    s.start <= s.end ? mmdd >= s.start && mmdd <= s.end : mmdd >= s.start || mmdd <= s.end,
  );
  return runes.find((r) => r.slug === hit?.slug) ?? runes[0];
}

const COPY = {
  tr: {
    badge: "runeyard.net · Üyelik & Bulut Çalışma Defteri",
    guestTitle: "Kış Odası Hesabı",
    guestSub:
      "Rune Yard mobil uygulamasındaki Google, Apple veya e-posta hesabınla giriş yapabilir; Çalışma Defterini, Doğum Mührünü ve bülten tercihlerini tüm cihazlarında ortak kullanabilirsin.",
    sharedNote:
      "Tek Hesap · Web + Mobil Uygulama (Firebase): Hesabın iOS/Android Rune Yard uygulamasıyla doğrudan ortaktır.",
    googleBtn: "Google ile Devam Et",
    appleBtn: "Apple ile Devam Et",
    orDivider: "veya e-posta ve şifre ile",
    tabs: {
      login: "Giriş Yap",
      register: "Üye Ol",
      reset: "Şifremi Unuttum",
    },
    emailLabel: "E-posta Adresi",
    passwordLabel: "Şifre",
    passwordHint: "En az 6 karakter",
    nameLabel: "Ad / Takma Ad (İsteğe Bağlı)",
    birthLabel: "Doğum Tarihi (İsteğe Bağlı · GG.AA.YYYY)",
    birthPlaceholder: "Örn: 06.03.1991",
    newsletterCheck: "Dolunay/Yeniay mektupları ve yeni Akademi dönem duyurularını almak istiyorum.",
    kvkkPrefix: "",
    kvkkLink: "Gizlilik Politikası ve 6698 sayılı KVKK metnini",
    kvkkSuffix: " okudum, kabul ediyorum.",
    loginBtn: "Giriş Yap",
    registerBtn: "Hesap Oluştur",
    resetBtn: "Sıfırlama Bağlantısı Gönder",
    resetDone: "Eğer bu e-posta sistemde kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Gelen kutunuzu ve spam klasörünü kontrol edin.",
    forgotLink: "Şifreni mi unuttun?",
    memberTitle: "Kış Odası Üye Odası",
    verified: "E-posta doğrulandı",
    unverified: "E-posta henüz doğrulanmadı",
    sendVerify: "Doğrulama E-postası Gönder",
    verifySent: "Doğrulama bağlantısı gönderildi.",
    logoutBtn: "Çıkış Yap",
    sealHeading: "Kişisel Doğum Rünün",
    sealEmpty: "Doğum tarihini profiline eklediğinde Kuzey Doğum Rünün burada hazır durur.",
    openSeal: "Rün Odasını Aç →",
    profileHeading: "Profil & Bülten Tercihleri",
    saveBtn: "Değişiklikleri Kaydet",
    saving: "Kaydediliyor…",
    savedMsg: "Profilin buluta kaydedildi.",
    topics: {
      sky: "Gökyüzü & Rün Notları",
      academy: "Akademi & Eğitimler",
      apps: "Yeni Mobil Uygulamalar",
    },
    sealsHeading: "Bulut Çalışma Defterim",
    sealsEmpty: "Henüz mühürlediğin bir oda yok. Herhangi bir rün veya gelenek odasını defterine ekleyebilirsin.",
    exportBtn: "Dışa Aktar (.md)",
    removeBtn: "Kaldır",
    dangerHeading: "Güvenlik & Hesabı Silme (KVKK)",
    resetSelfBtn: "Şifre Sıfırlama Maili Gönder",
    deleteToggle: "Hesabımı ve Tüm Verilerimi Kalıcı Sil",
    deleteWarn:
      "Bu işlem buluttaki profilini, Çalışma Defterini ve Firebase hesabını kalıcı olarak siler. Mobil uygulamada aktif bir VIP aboneliğin varsa ayrıca Google Play / App Store'dan iptal edilmelidir.",
    deletePwdPlaceholder: "Onaylamak için şifreni gir",
    deleteSocialHint: "Google veya Apple ile giriş yaptıysan aşağıdan doğrulayıp silebilirsin:",
    deleteGoogleBtn: "Google ile Doğrulayıp Sil",
    deleteAppleBtn: "Apple ile Doğrulayıp Sil",
    deleteConfirmBtn: "Evet, Hesabımı Kalıcı Sil",
    cancelBtn: "Vazgeç",
  },
  en: {
    badge: "runeyard.net · Account & Cloud Study Book",
    guestTitle: "Winter Hall Account",
    guestSub:
      "Sign in with the same Google, Apple, or email account used in the Rune Yard mobile app to sync your Study Book, Birth Seal, and dispatch preferences across devices.",
    sharedNote:
      "One Account · Web + Mobile App (Firebase): Shared directly with the iOS/Android Rune Yard app.",
    googleBtn: "Continue with Google",
    appleBtn: "Continue with Apple",
    orDivider: "or with email and password",
    tabs: {
      login: "Sign In",
      register: "Create Account",
      reset: "Reset Password",
    },
    emailLabel: "Email Address",
    passwordLabel: "Password",
    passwordHint: "At least 6 characters",
    nameLabel: "Name / Nickname (Optional)",
    birthLabel: "Birth Date (Optional · DD.MM.YYYY)",
    birthPlaceholder: "e.g. 06.03.1991",
    newsletterCheck: "Receive Full/New Moon sky letters and Academy cohort announcements.",
    kvkkPrefix: "I accept the ",
    kvkkLink: "Privacy Policy & Data Terms",
    kvkkSuffix: ".",
    loginBtn: "Sign In",
    registerBtn: "Create Account",
    resetBtn: "Send Reset Link",
    resetDone: "If this email is registered, a password reset link has been sent. Please check your inbox and spam folder.",
    forgotLink: "Forgot password?",
    memberTitle: "Winter Hall Member Room",
    verified: "Email verified",
    unverified: "Email not yet verified",
    sendVerify: "Send Verification Email",
    verifySent: "Verification email sent.",
    logoutBtn: "Sign Out",
    sealHeading: "Your Birth Rune",
    sealEmpty: "Add your birth date below to keep your Northern Birth Rune pinned here.",
    openSeal: "Open Rune Room →",
    profileHeading: "Profile & Dispatch Preferences",
    saveBtn: "Save Changes",
    saving: "Saving…",
    savedMsg: "Profile saved to cloud.",
    topics: {
      sky: "Sky & Rune Dispatches",
      academy: "Academy & Live Courses",
      apps: "New Mobile Apps",
    },
    sealsHeading: "Cloud Study Book",
    sealsEmpty: "No rooms sealed yet. Bookmark any rune or tradition room to sync it across devices.",
    exportBtn: "Export (.md)",
    removeBtn: "Remove",
    dangerHeading: "Security & Account Deletion",
    resetSelfBtn: "Send Password Reset Email",
    deleteToggle: "Permanently Delete Account & Data",
    deleteWarn:
      "This permanently deletes your cloud profile, Study Book, and Firebase account. Any active VIP subscription on Google Play or the App Store must be cancelled separately.",
    deletePwdPlaceholder: "Enter password to confirm",
    deleteSocialHint: "If you signed in with Google or Apple, verify below to delete:",
    deleteGoogleBtn: "Verify with Google & Delete",
    deleteAppleBtn: "Verify with Apple & Delete",
    deleteConfirmBtn: "Confirm Permanent Deletion",
    cancelBtn: "Cancel",
  },
  sv: {
    badge: "runeyard.net · Konto & Molnstudiebok",
    guestTitle: "Vinterrummets Konto",
    guestSub:
      "Logga in med samma Google-, Apple- eller e-postkonto som i mobilappen Rune Yard för att synka din Studiebok, ditt födelsesigill och dina brevval.",
    sharedNote:
      "Ett Konto · Webb + Mobilapp (Firebase): Delas direkt med Rune Yard på iOS och Android.",
    googleBtn: "Fortsätt med Google",
    appleBtn: "Fortsätt med Apple",
    orDivider: "eller med e-post och lösenord",
    tabs: {
      login: "Logga In",
      register: "Skapa Konto",
      reset: "Återställ Lösenord",
    },
    emailLabel: "E-postadress",
    passwordLabel: "Lösenord",
    passwordHint: "Minst 6 tecken",
    nameLabel: "Namn / Smeknamn (Valfritt)",
    birthLabel: "Födelsedatum (Valfritt · DD.MM.ÅÅÅÅ)",
    birthPlaceholder: "t.ex. 06.03.1991",
    newsletterCheck: "Ta emot månbrev och kursstarter från Akademin.",
    kvkkPrefix: "Jag godkänner ",
    kvkkLink: "Integritetspolicy & Villkor",
    kvkkSuffix: ".",
    loginBtn: "Logga In",
    registerBtn: "Skapa Konto",
    resetBtn: "Skicka Återställningslänk",
    resetDone: "Om adressen finns registrerad har en återställningslänk skickats. Kontrollera inkorg och skräppost.",
    forgotLink: "Glömt lösenord?",
    memberTitle: "Medlemsrum",
    verified: "E-post verifierad",
    unverified: "E-post ännu ej verifierad",
    sendVerify: "Skicka Verifieringsmail",
    verifySent: "Verifieringsmail skickat.",
    logoutBtn: "Logga Ut",
    sealHeading: "Din Födelseruna",
    sealEmpty: "Lägg till ditt födelsedatum nedan för att fästa din födelseruna här.",
    openSeal: "Öppna Runrummet →",
    profileHeading: "Profil & Nyhetsbrev",
    saveBtn: "Spara Ändringar",
    saving: "Sparar…",
    savedMsg: "Profilen har sparats i molnet.",
    topics: {
      sky: "Himmel & Runnotiser",
      academy: "Akademi & Kurser",
      apps: "Kommande Mobilappar",
    },
    sealsHeading: "Molnstudiebok",
    sealsEmpty: "Inga rum sparade ännu. Spara valfritt rum för att synka mellan enheter.",
    exportBtn: "Exportera (.md)",
    removeBtn: "Ta bort",
    dangerHeading: "Säkerhet & Radera Konto",
    resetSelfBtn: "Skicka Återställningsmail",
    deleteToggle: "Radera Konto & Alla Data Permanent",
    deleteWarn:
      "Detta raderar din molnprofil, Studiebok och ditt Firebase-konto permanent. Eventuell VIP-prenumeration måste avslutas i butiken separat.",
    deletePwdPlaceholder: "Ange lösenord för att bekräfta",
    deleteSocialHint: "Om du loggade in med Google eller Apple, verifiera nedan:",
    deleteGoogleBtn: "Verifiera med Google & Radera",
    deleteAppleBtn: "Verifiera med Apple & Radera",
    deleteConfirmBtn: "Bekräfta Permanent Radering",
    cancelBtn: "Avbryt",
  },
} as const;

function LoggedInPanel() {
  const { lang, localizeHref } = useLanguage();
  const { user, profile, logout, updateProfile, refresh } = useAuth();
  const c = COPY[lang];

  const [isim, setIsim] = useState(profile?.isim ?? "");
  const [dogumTarihi, setDogumTarihi] = useState(profile?.dogumTarihi ?? "");
  const [bultenOnayi, setBultenOnayi] = useState(Boolean(profile?.bultenOnayi));
  const [topics, setTopics] = useState<string[]>(profile?.bultenKonulari ?? ["sky"]);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [verifyFeedback, setVerifyFeedback] = useState<string | null>(null);
  const [resetFeedback, setResetFeedback] = useState<string | null>(null);
  const [showDelete, setShowDelete] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [socialDeleting, setSocialDeleting] = useState<SocialProviderName | null>(null);

  if (!user || !profile) return null;

  const parsedBirth = parseBirthDateString(profile.dogumTarihi);
  const birthRune = parsedBirth
    ? findBirthRuneQuick(parsedBirth.month, parsedBirth.day)
    : null;

  function toggleTopic(key: string) {
    setTopics((prev) =>
      prev.includes(key)
        ? prev.length > 1
          ? prev.filter((k) => k !== key)
          : prev
        : [...prev, key],
    );
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    const res = await updateProfile({
      isim: isim.trim(),
      dogumTarihi: dogumTarihi.trim(),
      bultenOnayi,
      bultenKonulari: topics,
      dil: lang,
    });
    setSaving(false);
    setFeedback(
      res.ok
        ? { kind: "ok", text: c.savedMsg }
        : { kind: "err", text: res.error },
    );
  }

  async function handleSendVerify() {
    setVerifyFeedback(null);
    const res = await fetch("/api/auth/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang }),
    });
    setVerifyFeedback(res.ok ? c.verifySent : "Gönderilemedi.");
  }

  async function handleSendReset() {
    if (!user) return;
    setResetFeedback(null);
    const res = await fetch("/api/auth/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: user.email, lang }),
    });
    setResetFeedback(res.ok ? c.resetDone : "Gönderilemedi.");
  }

  async function handleDelete(e: React.FormEvent) {
    e.preventDefault();
    setDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch("/api/auth/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: deletePassword, lang }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setDeleteError(data.error ?? "Hesap silinemedi.");
        setDeleting(false);
        return;
      }
      await refresh();
    } catch {
      setDeleteError("Bağlantı hatası.");
      setDeleting(false);
    }
  }

  async function handleSocialDelete(provider: SocialProviderName) {
    setSocialDeleting(provider);
    setDeleteError(null);
    const social = await signInWithProvider(provider, lang);
    if (!social.ok) {
      if (!social.cancelled) {
        setDeleteError(translateSocialError(social.code, "", lang, provider));
      }
      setSocialDeleting(null);
      return;
    }

    try {
      const res = await fetch("/api/auth/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ freshIdToken: social.idToken, lang }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setDeleteError(data.error ?? "Hesap silinemedi.");
        setSocialDeleting(null);
        return;
      }
      await refresh();
    } catch {
      setDeleteError("Bağlantı hatası.");
      setSocialDeleting(null);
    }
  }

  function handleExportSeals() {
    if (!profile || profile.defterim.length === 0) return;
    const lines = [
      `# ${c.sealsHeading} — RuneYard`,
      "",
      ...profile.defterim.map(
        (s) => `- [${s.title}](https://www.runeyard.net${s.path})`,
      ),
      "",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "runeyard-defterim.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="card-slate flex flex-col justify-between gap-4 border border-amber/40 p-6 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-amber uppercase">
            <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{c.memberTitle}</span>
          </span>
          <h1 className="mt-2 font-display text-3xl font-medium text-chalk sm:text-4xl">
            {profile.isim || user.email}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-chalk/70">
            <span>{user.email}</span>
            {user.emailVerified ? (
              <span className="inline-flex items-center gap-1 border border-amber/35 bg-amber/10 px-2 py-0.5 text-[10px] text-amber uppercase">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>{c.verified}</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleSendVerify}
                className="inline-flex items-center gap-1 border border-chalk/25 px-2 py-0.5 text-[10px] text-chalk/80 uppercase hover:border-amber hover:text-amber"
              >
                <Mail className="h-3 w-3" aria-hidden="true" />
                <span>{c.unverified} · {c.sendVerify}</span>
              </button>
            )}
          </div>
          {verifyFeedback ? (
            <p className="mt-2 text-xs text-amber">{verifyFeedback}</p>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => void logout()}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 border border-chalk/25 bg-black/40 px-4 text-xs tracking-[0.14em] text-chalk/85 uppercase transition hover:border-amber hover:text-amber"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{c.logoutBtn}</span>
        </button>
      </div>

      {/* Personal Birth Rune + Profile Settings */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="card-slate border border-chalk/15 p-6 lg:col-span-5">
          <p className="text-[10px] tracking-[0.2em] text-amber uppercase">
            {c.sealHeading}
          </p>
          {birthRune ? (
            <div className="mt-4">
              <div className="flex items-center gap-4">
                <span className="font-display text-6xl leading-none text-amber">
                  {birthRune.glyph}
                </span>
                <div>
                  <h2 className="font-display text-2xl font-medium text-chalk">
                    {birthRune.name}
                  </h2>
                  <p className="text-xs text-amber/85 italic">
                    {birthRune.subtitle[lang]}
                  </p>
                  <p className="mt-1 text-[11px] text-chalk/55">
                    {profile.dogumTarihi}
                  </p>
                </div>
              </div>
              <p className="mt-4 line-clamp-3 text-xs leading-6 text-chalk/78">
                {birthRune.text[lang][0]}
              </p>
              <Link
                href={localizeHref(`/runler/${birthRune.slug}`)}
                className="mt-4 inline-block border border-amber/45 bg-amber/12 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-amber uppercase transition hover:bg-amber hover:text-ink"
              >
                {c.openSeal}
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-chalk/70">{c.sealEmpty}</p>
          )}
        </div>

        <form
          onSubmit={handleSave}
          className="card-slate space-y-4 border border-chalk/15 p-6 lg:col-span-7"
        >
          <p className="text-[10px] tracking-[0.2em] text-amber uppercase">
            {c.profileHeading}
          </p>
          <div className="grid items-end gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-[10px] tracking-[0.14em] text-chalk/65 uppercase">
                {c.nameLabel}
              </label>
              <input
                id="prof-name"
                type="text"
                value={isim}
                onChange={(e) => setIsim(e.target.value)}
                className="mt-1 h-10 w-full border border-chalk/20 bg-black/55 px-3 text-sm text-chalk focus:border-amber focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-birth" className="block text-[10px] tracking-[0.14em] text-chalk/65 uppercase">
                {c.birthLabel}
              </label>
              <input
                id="prof-birth"
                type="text"
                value={dogumTarihi}
                onChange={(e) => setDogumTarihi(e.target.value)}
                placeholder={c.birthPlaceholder}
                className="mt-1 h-10 w-full border border-chalk/20 bg-black/55 px-3 text-sm text-chalk placeholder:text-chalk/35 focus:border-amber focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-xs leading-5 text-chalk/80">
            <input
              type="checkbox"
              checked={bultenOnayi}
              onChange={(e) => setBultenOnayi(e.target.checked)}
              className="mt-0.5 accent-[#d8ae5e]"
            />
            <span>{c.newsletterCheck}</span>
          </label>

          {bultenOnayi && (
            <div className="flex flex-wrap gap-2">
              {(["sky", "academy", "apps"] as const).map((k) => {
                const active = topics.includes(k);
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => toggleTopic(k)}
                    className={`border px-3 py-1 text-[10px] tracking-[0.12em] uppercase transition ${
                      active
                        ? "border-amber bg-amber/20 text-amber"
                        : "border-chalk/18 bg-black/35 text-chalk/65 hover:border-chalk/40"
                    }`}
                  >
                    {c.topics[k]}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={saving}
              className="h-10 border border-[#e5be73] bg-[#d4a857] px-5 font-display text-xs font-bold tracking-[0.16em] text-[#141a1c] uppercase transition hover:bg-[#e5be73] disabled:opacity-60"
            >
              {saving ? c.saving : c.saveBtn}
            </button>
            {feedback ? (
              <span className={`text-xs ${feedback.kind === "ok" ? "text-amber" : "text-red-300"}`}>
                {feedback.text}
              </span>
            ) : null}
          </div>
        </form>
      </div>

      {/* Cloud Study Book */}
      <section className="card-slate border border-chalk/15 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-chalk/12 pb-3">
          <p className="text-[10px] tracking-[0.2em] text-amber uppercase">
            {c.sealsHeading} ({profile.defterim.length})
          </p>
          {profile.defterim.length > 0 && (
            <button
              type="button"
              onClick={handleExportSeals}
              className="inline-flex items-center gap-1.5 border border-amber/40 bg-amber/10 px-3 py-1 text-[10px] tracking-[0.14em] text-amber uppercase hover:bg-amber hover:text-ink"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              <span>{c.exportBtn}</span>
            </button>
          )}
        </div>

        {profile.defterim.length === 0 ? (
          <p className="py-5 text-sm text-chalk/65">{c.sealsEmpty}</p>
        ) : (
          <ul className="mt-2 divide-y divide-chalk/10">
            {profile.defterim.map((item) => (
              <li
                key={item.path}
                className="flex items-center justify-between gap-3 py-3"
              >
                <Link
                  href={localizeHref(item.path)}
                  className="flex min-w-0 items-center gap-2 font-display text-lg text-chalk hover:text-amber"
                >
                  <Star className="h-3.5 w-3.5 shrink-0 text-amber" fill="currentColor" aria-hidden="true" />
                  <span className="truncate">{item.title}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleSavedSeal({ path: item.path, title: item.title })}
                  className="shrink-0 border border-chalk/15 px-2.5 py-1 text-[10px] tracking-[0.12em] text-chalk/60 uppercase hover:border-chalk/45 hover:text-chalk"
                >
                  {c.removeBtn}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Security & Account Deletion */}
      <section className="card-slate border border-chalk/15 p-6">
        <p className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-chalk/65 uppercase">
          <ShieldAlert className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
          <span>{c.dangerHeading}</span>
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleSendReset}
            className="border border-chalk/25 bg-black/40 px-4 py-2 text-[11px] tracking-[0.14em] text-chalk/85 uppercase hover:border-amber hover:text-amber"
          >
            {c.resetSelfBtn}
          </button>
          <button
            type="button"
            onClick={() => setShowDelete((prev) => !prev)}
            className="inline-flex items-center gap-1.5 border border-red-400/35 bg-red-950/20 px-4 py-2 text-[11px] tracking-[0.14em] text-red-200 uppercase hover:border-red-300"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{c.deleteToggle}</span>
          </button>
        </div>

        {resetFeedback ? (
          <p className="mt-3 text-xs text-amber">{resetFeedback}</p>
        ) : null}

        {showDelete && (
          <form
            onSubmit={handleDelete}
            className="mt-4 space-y-3 border border-red-400/30 bg-red-950/20 p-4"
          >
            <p className="text-xs leading-6 text-chalk/80">{c.deleteWarn}</p>
            <div className="flex flex-wrap gap-2">
              <input
                type="password"
                required
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                placeholder={c.deletePwdPlaceholder}
                className="h-10 min-w-[220px] flex-1 border border-chalk/25 bg-black/60 px-3 text-sm text-chalk focus:border-red-300 focus:outline-none"
              />
              <button
                type="submit"
                disabled={deleting || socialDeleting !== null}
                className="h-10 border border-red-400 bg-red-700/80 px-4 text-xs font-semibold tracking-[0.12em] text-white uppercase hover:bg-red-600 disabled:opacity-60"
              >
                {deleting ? "..." : c.deleteConfirmBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDelete(false);
                  setDeleteError(null);
                  setDeletePassword("");
                }}
                className="h-10 border border-chalk/25 px-3 text-xs uppercase text-chalk/75"
              >
                {c.cancelBtn}
              </button>
            </div>
            <div className="border-t border-red-400/20 pt-3">
              <p className="text-[11px] text-chalk/65">{c.deleteSocialHint}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={deleting || socialDeleting !== null}
                  onClick={() => void handleSocialDelete("google")}
                  className="inline-flex h-9 items-center gap-2 border border-chalk/25 bg-black/50 px-3 text-[11px] tracking-[0.08em] text-chalk/85 uppercase transition hover:border-red-300 hover:text-red-200 disabled:opacity-60"
                >
                  <GoogleMark />
                  <span>{socialDeleting === "google" ? "…" : c.deleteGoogleBtn}</span>
                </button>
                <button
                  type="button"
                  disabled={deleting || socialDeleting !== null}
                  onClick={() => void handleSocialDelete("apple")}
                  className="inline-flex h-9 items-center gap-2 border border-chalk/25 bg-black/50 px-3 text-[11px] tracking-[0.08em] text-chalk/85 uppercase transition hover:border-red-300 hover:text-red-200 disabled:opacity-60"
                >
                  <AppleMark />
                  <span>{socialDeleting === "apple" ? "…" : c.deleteAppleBtn}</span>
                </button>
              </div>
            </div>
            {deleteError ? <p className="text-xs text-red-300">{deleteError}</p> : null}
          </form>
        )}
      </section>
    </div>
  );
}

export function AccountRoom() {
  const { lang, localizeHref } = useLanguage();
  const { user, profile, loading, login, loginWithProvider, register } = useAuth();
  const c = COPY[lang];

  const [tab, setTab] = useState<AuthTab>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isim, setIsim] = useState("");
  const [dogumTarihi, setDogumTarihi] = useState("");
  const [bultenOnayi, setBultenOnayi] = useState(true);
  const [kvkkOnayi, setKvkkOnayi] = useState(false);
  const [pending, setPending] = useState(false);
  const [socialPending, setSocialPending] = useState<SocialProviderName | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  async function handleSocialAuth(provider: SocialProviderName) {
    setError(null);
    setResetSent(false);
    setSocialPending(provider);
    const res = await loginWithProvider(provider, lang);
    if (!res.ok && !res.cancelled) {
      setError(translateSocialError(res.code, res.error, lang, provider));
    }
    setSocialPending(null);
  }

  // Safely read optional ?tab= query param on client without breaking static prerender.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tParam = params.get("tab");
    if (tParam === "register" || tParam === "login" || tParam === "reset") {
      // schedule microtask to avoid sync setState lint warning
      queueMicrotask(() => setTab(tParam));
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResetSent(false);
    setPending(true);

    if (tab === "login") {
      const res = await login(email, password, lang);
      if (!res.ok) setError(res.error);
    } else if (tab === "register") {
      const res = await register({
        email,
        password,
        isim,
        dogumTarihi,
        kvkkOnayi,
        bultenOnayi,
        bultenKonulari: ["sky"],
        lang,
      });
      if (!res.ok) setError(res.error);
    } else {
      try {
        const res = await fetch("/api/auth/reset", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, lang }),
        });
        const data = (await res.json()) as { ok?: boolean; error?: string };
        if (!res.ok || !data.ok) {
          setError(data.error ?? "Gönderilemedi.");
        } else {
          setResetSent(true);
        }
      } catch {
        setError("Bağlantı hatası.");
      }
    }
    setPending(false);
  }

  return (
    <HallShell>
      <main id="icerik" className="mx-auto min-h-[72vh] w-full max-w-4xl px-4 py-10 sm:px-8 sm:py-16">
        <p className="text-[10px] tracking-[0.22em] text-amber uppercase">{c.badge}</p>

        {loading ? (
          <div className="mt-8 card-slate border border-chalk/12 p-10 text-center text-sm text-chalk/55">
            …
          </div>
        ) : user && profile ? (
          <div className="mt-5">
            <LoggedInPanel key={`${user.uid}-${profile.sonGuncelleme}`} />
          </div>
        ) : (
          <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex h-12 w-12 items-center justify-center border border-amber/40 bg-amber/10 text-amber">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.025em] text-chalk sm:text-5xl">
                {c.guestTitle}
              </h1>
              <p className="mt-3 text-sm leading-7 text-chalk/78">{c.guestSub}</p>
              <div className="mt-5 border-l-2 border-amber/50 bg-amber/[0.05] px-4 py-3 text-xs leading-6 text-chalk/80">
                {c.sharedNote}
              </div>
            </div>

            <div className="card-slate border border-amber/35 p-5 sm:p-7 lg:col-span-7">
              <div className="grid grid-cols-3 gap-1 border border-chalk/15 bg-black/40 p-1">
                {(["login", "register", "reset"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key);
                      setError(null);
                      setResetSent(false);
                    }}
                    className={`py-2 text-[11px] tracking-[0.1em] uppercase transition ${
                      tab === key
                        ? "bg-[#d4a857] font-bold text-[#141a1c]"
                        : "text-chalk/65 hover:text-chalk"
                    }`}
                  >
                    {c.tabs[key]}
                  </button>
                ))}
              </div>

              {tab !== "reset" && (
                <div className="mt-6">
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      disabled={pending || socialPending !== null}
                      onClick={() => void handleSocialAuth("google")}
                      className="inline-flex h-11 w-full items-center justify-center gap-2.5 border border-chalk/25 bg-[#0a0e0c] px-4 text-xs font-medium tracking-[0.12em] text-chalk uppercase transition hover:border-amber hover:bg-amber/10 hover:text-amber disabled:opacity-60"
                    >
                      <GoogleMark />
                      <span>{socialPending === "google" ? "…" : c.googleBtn}</span>
                    </button>
                    <button
                      type="button"
                      disabled={pending || socialPending !== null}
                      onClick={() => void handleSocialAuth("apple")}
                      className="inline-flex h-11 w-full items-center justify-center gap-2.5 border border-chalk/25 bg-[#0a0e0c] px-4 text-xs font-medium tracking-[0.12em] text-chalk uppercase transition hover:border-amber hover:bg-amber/10 hover:text-amber disabled:opacity-60"
                    >
                      <AppleMark />
                      <span>{socialPending === "apple" ? "…" : c.appleBtn}</span>
                    </button>
                  </div>
                  <div className="my-5 flex items-center gap-3">
                    <span className="h-px flex-1 bg-chalk/15" aria-hidden="true" />
                    <span className="text-[10px] tracking-[0.14em] text-chalk/55 uppercase">
                      {c.orDivider}
                    </span>
                    <span className="h-px flex-1 bg-chalk/15" aria-hidden="true" />
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className={`${tab === "reset" ? "mt-6" : ""} space-y-4`}>
                <div>
                  <label htmlFor="auth-email" className="block text-[10px] tracking-[0.16em] text-amber uppercase">
                    {c.emailLabel}
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@eposta.com"
                    className="mt-1.5 h-10 w-full border border-chalk/25 bg-black/55 px-3 text-sm text-chalk placeholder:text-chalk/35 focus:border-amber focus:outline-none"
                  />
                </div>

                {tab !== "reset" && (
                  <div>
                    <div className="flex items-center justify-between">
                      <label htmlFor="auth-password" className="block text-[10px] tracking-[0.16em] text-amber uppercase">
                        {c.passwordLabel}
                      </label>
                      {tab === "login" && (
                        <button
                          type="button"
                          onClick={() => {
                            setTab("reset");
                            setError(null);
                          }}
                          className="text-[10px] text-chalk/60 hover:text-amber"
                        >
                          {c.forgotLink}
                        </button>
                      )}
                    </div>
                    <input
                      id="auth-password"
                      type="password"
                      required
                      minLength={tab === "register" ? 6 : 1}
                      autoComplete={tab === "register" ? "new-password" : "current-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={tab === "register" ? c.passwordHint : "••••••"}
                      className="mt-1.5 h-10 w-full border border-chalk/25 bg-black/55 px-3 text-sm text-chalk placeholder:text-chalk/35 focus:border-amber focus:outline-none"
                    />
                  </div>
                )}

                {tab === "register" && (
                  <>
                    <div className="grid items-end gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="reg-name" className="block text-[10px] tracking-[0.14em] text-chalk/70 uppercase">
                          {c.nameLabel}
                        </label>
                        <input
                          id="reg-name"
                          type="text"
                          value={isim}
                          onChange={(e) => setIsim(e.target.value)}
                          className="mt-1 h-10 w-full border border-chalk/20 bg-black/55 px-3 text-sm text-chalk focus:border-amber focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="reg-birth" className="block text-[10px] tracking-[0.14em] text-chalk/70 uppercase">
                          {c.birthLabel}
                        </label>
                        <input
                          id="reg-birth"
                          type="text"
                          value={dogumTarihi}
                          onChange={(e) => setDogumTarihi(e.target.value)}
                          placeholder={c.birthPlaceholder}
                          className="mt-1 h-10 w-full border border-chalk/20 bg-black/55 px-3 text-sm text-chalk placeholder:text-chalk/35 focus:border-amber focus:outline-none"
                        />
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 text-xs leading-5 text-chalk/78">
                      <input
                        type="checkbox"
                        checked={bultenOnayi}
                        onChange={(e) => setBultenOnayi(e.target.checked)}
                        className="mt-0.5 accent-[#d8ae5e]"
                      />
                      <span>{c.newsletterCheck}</span>
                    </label>

                    <label className="flex items-start gap-2.5 text-xs leading-5 text-chalk/85">
                      <input
                        type="checkbox"
                        required
                        checked={kvkkOnayi}
                        onChange={(e) => setKvkkOnayi(e.target.checked)}
                        className="mt-0.5 accent-[#d8ae5e]"
                      />
                      <span>
                        {c.kvkkPrefix}
                        <Link
                          href={localizeHref("/gizlilik")}
                          className="text-amber underline underline-offset-2 hover:text-chalk"
                        >
                          {c.kvkkLink}
                        </Link>
                        {c.kvkkSuffix}
                      </span>
                    </label>
                  </>
                )}

                {error ? (
                  <p className="border border-red-400/35 bg-red-950/25 px-3 py-2 text-xs text-red-200">
                    {error}
                  </p>
                ) : null}

                {resetSent ? (
                  <p className="border border-amber/40 bg-amber/10 px-3 py-2 text-xs leading-5 text-amber">
                    {c.resetDone}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={pending || socialPending !== null}
                  className="h-11 w-full border border-[#e5be73] bg-[#d4a857] font-display text-xs font-bold tracking-[0.18em] text-[#141a1c] uppercase transition hover:bg-[#e5be73] disabled:opacity-60"
                >
                  {pending
                    ? "…"
                    : tab === "login"
                      ? c.loginBtn
                      : tab === "register"
                        ? c.registerBtn
                        : c.resetBtn}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </HallShell>
  );
}
