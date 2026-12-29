import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth-session";
import type { Lang } from "@/lib/copy";
import {
  addToResendAudience,
  buildWelcomeEmail,
  sendBrandedEmail,
} from "@/lib/email-mailer";
import {
  firebaseSendEmailVerification,
  firebaseSignUp,
  firestorePatchProfile,
  firestoreReadProfile,
  translateFirebaseError,
} from "@/lib/firebase-rest";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseLang(raw: unknown): Lang {
  return raw === "en" || raw === "sv" ? raw : "tr";
}

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const lang = parseLang(body.lang);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const isim = typeof body.isim === "string" ? body.isim.trim().slice(0, 100) : "";
  const dogumTarihi =
    typeof body.dogumTarihi === "string" ? body.dogumTarihi.trim().slice(0, 32) : "";
  const kvkkOnayi = Boolean(body.kvkkOnayi);
  const bultenOnayi = Boolean(body.bultenOnayi);
  const bultenKonulari = Array.isArray(body.bultenKonulari)
    ? body.bultenKonulari.filter((x): x is string => typeof x === "string")
    : ["sky"];

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: translateFirebaseError("INVALID_EMAIL", lang) },
      { status: 400 },
    );
  }
  if (password.length < 6) {
    return NextResponse.json(
      { error: translateFirebaseError("WEAK_PASSWORD", lang) },
      { status: 400 },
    );
  }
  if (!kvkkOnayi) {
    return NextResponse.json(
      {
        error:
          lang === "en"
            ? "Please accept the Privacy Policy & Terms to create an account."
            : lang === "sv"
              ? "Godkänn integritetspolicyn för att skapa ett konto."
              : "Hesap oluşturmak için Gizlilik Politikası ve KVKK onayını işaretleyin.",
      },
      { status: 400 },
    );
  }

  const authRes = await firebaseSignUp(email, password);
  if (!authRes.ok) {
    return NextResponse.json(
      { error: translateFirebaseError(authRes.code, lang), code: authRes.code },
      { status: authRes.status >= 400 && authRes.status < 500 ? 400 : 502 },
    );
  }

  const { uid, idToken, refreshToken, expiresIn } = authRes.data;
  const nowIso = new Date().toISOString();

  await firestorePatchProfile(uid, idToken, {
    isim,
    dogumTarihi,
    mail: email,
    kvkkOnayi: true,
    kayitTarihi: nowIso,
    bultenOnayi,
    bultenKonulari,
    dil: lang,
  });

  // Non-blocking verification & welcome emails
  void firebaseSendEmailVerification(idToken, lang);
  const mail = buildWelcomeEmail({ name: isim, lang, kind: "member" });
  void sendBrandedEmail({ to: email, subject: mail.subject, html: mail.html });
  if (bultenOnayi) {
    void addToResendAudience({ email, name: isim });
  }

  const profile = await firestoreReadProfile(uid, idToken, email);
  const response = NextResponse.json({
    ok: true,
    user: { uid, email, emailVerified: false },
    profile,
  });

  setSessionCookie(response, {
    uid,
    email,
    idToken,
    refreshToken,
    expiresAt: Date.now() + expiresIn * 1000,
  });
  return response;
}
