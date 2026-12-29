import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth-session";
import type { Lang } from "@/lib/copy";
import {
  firebaseLookupAccount,
  firestorePatchProfile,
  firestoreReadProfile,
  translateFirebaseError,
} from "@/lib/firebase-rest";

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
  const idToken = typeof body.idToken === "string" ? body.idToken.trim() : "";
  const refreshToken =
    typeof body.refreshToken === "string" ? body.refreshToken.trim() : "";
  const displayName =
    typeof body.displayName === "string" ? body.displayName.trim().slice(0, 100) : "";

  if (!idToken) {
    return NextResponse.json(
      { error: translateFirebaseError("INVALID_ID_TOKEN", lang) },
      { status: 400 },
    );
  }

  const account = await firebaseLookupAccount(idToken);
  if (!account || !account.uid) {
    return NextResponse.json(
      {
        error:
          lang === "en"
            ? "Could not verify social sign-in session. Please try again."
            : lang === "sv"
              ? "Kunde inte verifiera inloggningen. Försök igen."
              : "Sosyal giriş oturumu doğrulanamadı. Lütfen tekrar deneyin.",
      },
      { status: 401 },
    );
  }

  const existing = await firestoreReadProfile(
    account.uid,
    idToken,
    account.email,
  );

  let profile = existing;
  if (!existing.kayitTarihi) {
    const nowIso = new Date().toISOString();
    await firestorePatchProfile(account.uid, idToken, {
      isim: existing.isim || displayName,
      mail: account.email,
      kvkkOnayi: true,
      kayitTarihi: nowIso,
      dil: lang,
    });
    profile = await firestoreReadProfile(account.uid, idToken, account.email);
  }

  const response = NextResponse.json({
    ok: true,
    user: {
      uid: account.uid,
      email: account.email,
      emailVerified: account.emailVerified,
    },
    profile,
  });

  setSessionCookie(response, {
    uid: account.uid,
    email: account.email,
    idToken,
    refreshToken,
    expiresAt: Date.now() + 3600 * 1000,
  });

  return response;
}
