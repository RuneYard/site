import { NextResponse } from "next/server";
import {
  clearSessionCookie,
  getValidSession,
  setSessionCookie,
} from "@/lib/auth-session";
import type { Lang } from "@/lib/copy";
import {
  firebaseSendEmailVerification,
  translateFirebaseError,
} from "@/lib/firebase-rest";

export async function POST(request: Request) {
  const { session, refreshed, clearCookie } = await getValidSession();
  if (!session) {
    const res = NextResponse.json({ error: "Oturum gerekli." }, { status: 401 });
    if (clearCookie) clearSessionCookie(res);
    return res;
  }

  let lang: Lang = "tr";
  try {
    const body = (await request.json()) as { lang?: unknown };
    if (body.lang === "en" || body.lang === "sv") lang = body.lang;
  } catch {
    // optional body
  }

  const result = await firebaseSendEmailVerification(session.idToken, lang);
  if (!result.ok) {
    const res = NextResponse.json(
      { error: translateFirebaseError(result.code || "HTTP_400", lang) },
      { status: 400 },
    );
    if (refreshed) setSessionCookie(res, session);
    return res;
  }

  const res = NextResponse.json({ ok: true });
  if (refreshed) setSessionCookie(res, session);
  return res;
}
