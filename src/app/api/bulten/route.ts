import { NextResponse } from "next/server";
import { getValidSession, setSessionCookie } from "@/lib/auth-session";
import type { Lang } from "@/lib/copy";
import {
  addToResendAudience,
  buildWelcomeEmail,
  sendBrandedEmail,
} from "@/lib/email-mailer";
import { firestorePatchProfile } from "@/lib/firebase-rest";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "İstek okunamadı." }, { status: 400 });
  }

  const email =
    typeof body === "object" &&
    body !== null &&
    "email" in body &&
    typeof body.email === "string"
      ? body.email.trim().toLowerCase()
      : "";

  const name =
    typeof body === "object" &&
    body !== null &&
    "name" in body &&
    typeof body.name === "string"
      ? body.name.trim().slice(0, 80)
      : "";

  const interest =
    typeof body === "object" &&
    body !== null &&
    "interest" in body &&
    typeof body.interest === "string" &&
    (body.interest === "sky" || body.interest === "academy" || body.interest === "apps")
      ? body.interest
      : "sky";

  const lang: Lang =
    typeof body === "object" &&
    body !== null &&
    "lang" in body &&
    (body.lang === "en" || body.lang === "sv" || body.lang === "tr")
      ? body.lang
      : "tr";

  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      {
        error:
          lang === "en"
            ? "Please enter a valid email address."
            : lang === "sv"
              ? "Ange en giltig e-postadress."
              : "Lütfen geçerli bir e-posta adresi girin.",
      },
      { status: 400 },
    );
  }

  // If the visitor is signed in, also save newsletter consent straight to Firestore.
  let syncedToProfile = false;
  const { session, refreshed } = await getValidSession();
  if (session) {
    const patchRes = await firestorePatchProfile(session.uid, session.idToken, {
      bultenOnayi: true,
      bultenKonulari: [interest],
      ...(name ? { isim: name } : {}),
      dil: lang,
    });
    syncedToProfile = patchRes.ok;
  }

  let mode: "webhook" | "resend" | "firebase" | "local" = syncedToProfile
    ? "firebase"
    : "local";

  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const whRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          interest,
          lang,
          source: "runeyard.net",
          subscribedAt: new Date().toISOString(),
        }),
      });
      if (whRes.ok) mode = "webhook";
    } catch {
      // fall through gracefully
    }
  }

  const addedAudience = await addToResendAudience({ email, name });
  if (addedAudience) mode = "resend";

  const welcome = buildWelcomeEmail({ name, lang, kind: "newsletter" });
  void sendBrandedEmail({
    to: email,
    subject: welcome.subject,
    html: welcome.html,
  });

  const res = NextResponse.json({ ok: true, mode, syncedToProfile });
  if (session && refreshed) {
    setSessionCookie(res, session);
  }
  return res;
}
