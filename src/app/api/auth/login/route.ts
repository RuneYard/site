import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth-session";
import type { Lang } from "@/lib/copy";
import {
  firebaseLookupAccount,
  firebaseSignIn,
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

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: translateFirebaseError("INVALID_EMAIL", lang) },
      { status: 400 },
    );
  }
  if (!password) {
    return NextResponse.json(
      { error: translateFirebaseError("INVALID_LOGIN_CREDENTIALS", lang) },
      { status: 400 },
    );
  }

  const authRes = await firebaseSignIn(email, password);
  if (!authRes.ok) {
    return NextResponse.json(
      { error: translateFirebaseError(authRes.code, lang), code: authRes.code },
      { status: 401 },
    );
  }

  const { uid, idToken, refreshToken, expiresIn } = authRes.data;
  const [account, profile] = await Promise.all([
    firebaseLookupAccount(idToken),
    firestoreReadProfile(uid, idToken, email),
  ]);

  const response = NextResponse.json({
    ok: true,
    user: {
      uid,
      email: account?.email || email,
      emailVerified: Boolean(account?.emailVerified),
    },
    profile,
  });

  setSessionCookie(response, {
    uid,
    email: account?.email || email,
    idToken,
    refreshToken,
    expiresAt: Date.now() + expiresIn * 1000,
  });
  return response;
}
