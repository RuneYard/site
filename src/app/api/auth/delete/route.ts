import { NextResponse } from "next/server";
import { clearSessionCookie, getValidSession } from "@/lib/auth-session";
import type { Lang } from "@/lib/copy";
import {
  firebaseDeleteAccount,
  firebaseSignIn,
  firestoreDeleteProfile,
  translateFirebaseError,
} from "@/lib/firebase-rest";

export async function POST(request: Request) {
  const { session, clearCookie } = await getValidSession();
  if (!session) {
    const res = NextResponse.json({ error: "Oturum gerekli." }, { status: 401 });
    if (clearCookie) clearSessionCookie(res);
    return res;
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const lang: Lang =
    body.lang === "en" || body.lang === "sv" ? body.lang : "tr";
  const password = typeof body.password === "string" ? body.password : "";
  if (!password) {
    return NextResponse.json(
      {
        error:
          lang === "en"
            ? "Please enter your password to confirm deletion."
            : lang === "sv"
              ? "Ange ditt lösenord för att bekräfta radering."
              : "Hesabı silmek için lütfen şifrenizi girin.",
      },
      { status: 400 },
    );
  }

  const reauth = await firebaseSignIn(session.email, password);
  if (!reauth.ok) {
    return NextResponse.json(
      { error: translateFirebaseError(reauth.code, lang), code: reauth.code },
      { status: 401 },
    );
  }

  // Delete Firestore profile FIRST while the token is still valid.
  const delDoc = await firestoreDeleteProfile(reauth.data.uid, reauth.data.idToken);
  if (!delDoc.ok) {
    return NextResponse.json(
      { error: translateFirebaseError(`HTTP_${delDoc.status}`, lang) },
      { status: 502 },
    );
  }

  const delAuth = await firebaseDeleteAccount(reauth.data.idToken);
  if (!delAuth.ok) {
    return NextResponse.json(
      { error: translateFirebaseError(delAuth.code || "HTTP_500", lang) },
      { status: 502 },
    );
  }

  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
}
