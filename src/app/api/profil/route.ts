import { NextResponse } from "next/server";
import {
  clearSessionCookie,
  getValidSession,
  setSessionCookie,
} from "@/lib/auth-session";
import {
  firestorePatchProfile,
  firestoreReadProfile,
  type ProfilePatchInput,
  type SavedSealItem,
} from "@/lib/firebase-rest";

export async function PATCH(request: Request) {
  const { session, refreshed, clearCookie } = await getValidSession();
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

  const patch: ProfilePatchInput = {};

  if (typeof body.isim === "string") {
    patch.isim = body.isim.trim().slice(0, 100);
  }
  if (typeof body.dogumTarihi === "string") {
    patch.dogumTarihi = body.dogumTarihi.trim().slice(0, 32);
  }
  if (typeof body.bultenOnayi === "boolean") {
    patch.bultenOnayi = body.bultenOnayi;
  }
  if (Array.isArray(body.bultenKonulari)) {
    patch.bultenKonulari = body.bultenKonulari.filter(
      (x): x is string => x === "sky" || x === "academy" || x === "apps",
    );
  }
  if (body.dil === "tr" || body.dil === "en" || body.dil === "sv") {
    patch.dil = body.dil;
  }
  if (Array.isArray(body.defterim)) {
    patch.defterim = body.defterim
      .filter(
        (item): item is SavedSealItem =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as SavedSealItem).path === "string" &&
          (item as SavedSealItem).path.startsWith("/") &&
          typeof (item as SavedSealItem).title === "string",
      )
      .slice(0, 200)
      .map((item) => ({
        path: item.path.slice(0, 240),
        title: item.title.slice(0, 240),
        addedAt: typeof item.addedAt === "number" ? item.addedAt : Date.now(),
      }));
  }

  const writeRes = await firestorePatchProfile(session.uid, session.idToken, patch);
  if (!writeRes.ok) {
    const res = NextResponse.json(
      { error: "Profil güncellenemedi.", status: writeRes.status },
      { status: 502 },
    );
    if (refreshed) setSessionCookie(res, session);
    return res;
  }

  const profile = await firestoreReadProfile(
    session.uid,
    session.idToken,
    session.email,
  );
  const res = NextResponse.json({ ok: true, profile });
  if (refreshed) setSessionCookie(res, session);
  return res;
}
