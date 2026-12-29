import { NextResponse } from "next/server";
import type { Lang } from "@/lib/copy";
import {
  firebaseSendPasswordReset,
  translateFirebaseError,
} from "@/lib/firebase-rest";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const lang: Lang =
    body.lang === "en" || body.lang === "sv" ? body.lang : "tr";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: translateFirebaseError("INVALID_EMAIL", lang) },
      { status: 400 },
    );
  }

  const result = await firebaseSendPasswordReset(email, lang);
  if (!result.ok) {
    return NextResponse.json(
      {
        error: translateFirebaseError(result.code || "HTTP_500", lang),
        code: result.code,
      },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true });
}
