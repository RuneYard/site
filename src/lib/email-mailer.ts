import type { Lang } from "@/lib/copy";

const SITE_URL = "https://www.runeyard.net";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildWelcomeEmail({
  name,
  lang,
  kind,
}: {
  name?: string;
  lang: Lang;
  kind: "member" | "newsletter";
}): { subject: string; html: string } {
  const displayName = name?.trim() ? escapeHtml(name.trim()) : "";

  const copy = {
    tr: {
      subject:
        kind === "member"
          ? "RuneYard Kış Odasına Hoş Geldin"
          : "RuneYard Kış Odası Bültenine Katıldın",
      eyebrow:
        kind === "member"
          ? "RUNEYARD · ÜYELİK & BULUT DEFTER"
          : "RUNEYARD · KIŞ ODASI BÜLTENİ",
      heading: displayName
        ? `Hoş geldin, ${displayName}`
        : "Kış Odasına Hoş Geldin",
      body:
        kind === "member"
          ? "RuneYard hesabın hazır. Bu aynı hesapla hem runeyard.net üzerinde hem de Rune Yard mobil uygulamasında tek profil, buluta senkronize Çalışma Defterim ve kayıtlı Doğum Mührünle devam edebilirsin."
          : "Dolunay ve Yeniay geçişlerini, Akademi dönem açılışlarını ve yeni uygulama duyurularını gürültüsüz mektuplar halinde gelen kutuna göndereceğiz.",
      ctaLabel: kind === "member" ? "Hesabıma Git" : "Rün Çarkını Aç",
      ctaHref: kind === "member" ? `${SITE_URL}/hesap` : `${SITE_URL}/runler`,
      footer:
        "Bu e-posta runeyard.net üzerinden yaptığın kayıt üzerine gönderildi. Tercihlerini istediğin zaman /hesap sayfasından veya runeyard@gmail.com adresine yazarak güncelleyebilirsin.",
    },
    en: {
      subject:
        kind === "member"
          ? "Welcome to the RuneYard Winter Hall"
          : "You Joined the RuneYard Winter Hall Dispatch",
      eyebrow:
        kind === "member"
          ? "RUNEYARD · MEMBER ACCOUNT"
          : "RUNEYARD · WINTER HALL DISPATCH",
      heading: displayName
        ? `Welcome, ${displayName}`
        : "Welcome to the Winter Hall",
      body:
        kind === "member"
          ? "Your RuneYard account is active. Use the exact same email and password across runeyard.net and the Rune Yard mobile app to keep your Study Book and Birth Seal synced."
          : "We will write quietly when major lunar thresholds, Academy cohorts, or companion app releases open.",
      ctaLabel: kind === "member" ? "Open My Account" : "Explore the Rune Wheel",
      ctaHref: kind === "member" ? `${SITE_URL}/en/hesap` : `${SITE_URL}/en/runler`,
      footer:
        "Sent following your signup on runeyard.net. Manage preferences anytime at /en/hesap or via runeyard@gmail.com.",
    },
    sv: {
      subject:
        kind === "member"
          ? "Välkommen till RuneYards Vinterrum"
          : "Du har gått med i RuneYards Nyhetsbrev",
      eyebrow:
        kind === "member"
          ? "RUNEYARD · MEDLEMSKONTO"
          : "RUNEYARD · VINTERRUMMETS BREV",
      heading: displayName
        ? `Välkommen, ${displayName}`
        : "Välkommen till Vinterrummet",
      body:
        kind === "member"
          ? "Ditt RuneYard-konto är aktivt. Använd samma e-post och lösenord på runeyard.net och i mobilappen Rune Yard för att synka din Studiebok och ditt födelsesigill."
          : "Vi hör av oss stilla vid fullmåne, nymåne, kursstarter och nya applanseringar.",
      ctaLabel: kind === "member" ? "Öppna Mitt Konto" : "Öppna Runhjulet",
      ctaHref: kind === "member" ? `${SITE_URL}/sv/hesap` : `${SITE_URL}/sv/runler`,
      footer:
        "Skickat efter din registrering på runeyard.net. Hantera inställningar på /sv/hesap eller via runeyard@gmail.com.",
    },
  }[lang];

  const html = `<!doctype html>
<html lang="${lang}">
<body style="margin:0;padding:0;background-color:#0d1210;color:#efe8d8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0d1210;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#121916;border:1px solid #a8824a;">
          <tr>
            <td style="padding:28px 32px 20px;border-bottom:1px solid rgba(239,232,216,0.12);">
              <p style="margin:0;font-size:10px;letter-spacing:0.22em;color:#d8ae5e;text-transform:uppercase;">${copy.eyebrow}</p>
              <h1 style="margin:14px 0 0;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#efe8d8;">${copy.heading}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px;">
              <p style="margin:0;font-size:15px;line-height:1.7;color:#dfd7c6;">${copy.body}</p>
              <p style="margin:26px 0 0;">
                <a href="${copy.ctaHref}" style="display:inline-block;background-color:#d4a857;color:#141a1c;text-decoration:none;padding:12px 24px;font-size:12px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;">${copy.ctaLabel}</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px 24px;border-top:1px solid rgba(239,232,216,0.1);font-size:11px;line-height:1.6;color:#9a9280;">
              <p style="margin:0;">${copy.footer}</p>
              <p style="margin:10px 0 0;"><a href="${SITE_URL}/gizlilik" style="color:#d8ae5e;text-decoration:none;">runeyard.net/gizlilik</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject: copy.subject, html };
}

export async function sendBrandedEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const from = process.env.RESEND_FROM_EMAIL || "RuneYard <bulten@runeyard.net>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function addToResendAudience({
  email,
  name,
}: {
  email: string;
  name?: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!apiKey || !audienceId) return false;

  try {
    const res = await fetch(
      `https://api.resend.com/audiences/${audienceId}/contacts`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          first_name: name?.trim() || undefined,
          unsubscribed: false,
        }),
      },
    );
    return res.ok;
  } catch {
    return false;
  }
}
