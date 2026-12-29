import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { firebaseRefreshToken } from "@/lib/firebase-rest";

export const SESSION_COOKIE_NAME = "ry_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

export type SessionPayload = {
  uid: string;
  email: string;
  idToken: string;
  refreshToken: string;
  expiresAt: number;
};

export function encodeSession(session: SessionPayload): string {
  return Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
}

export function decodeSession(raw: string | undefined): SessionPayload | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(raw, "base64url").toString("utf8"),
    ) as Partial<SessionPayload>;
    if (
      typeof parsed.uid === "string" &&
      parsed.uid.length > 0 &&
      typeof parsed.idToken === "string" &&
      typeof parsed.refreshToken === "string" &&
      typeof parsed.expiresAt === "number"
    ) {
      return {
        uid: parsed.uid,
        email: typeof parsed.email === "string" ? parsed.email : "",
        idToken: parsed.idToken,
        refreshToken: parsed.refreshToken,
        expiresAt: parsed.expiresAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function setSessionCookie(response: NextResponse, session: SessionPayload): void {
  response.cookies.set(SESSION_COOKIE_NAME, encodeSession(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

const PERMANENT_ERRORS = [
  "TOKEN_EXPIRED",
  "USER_DISABLED",
  "USER_NOT_FOUND",
  "INVALID_REFRESH_TOKEN",
];

export async function getValidSession(): Promise<{
  session: SessionPayload | null;
  refreshed: boolean;
  clearCookie: boolean;
}> {
  const store = await cookies();
  const raw = store.get(SESSION_COOKIE_NAME)?.value;
  const current = decodeSession(raw);
  if (!current) {
    return { session: null, refreshed: false, clearCookie: Boolean(raw) };
  }

  if (Date.now() < current.expiresAt - 90_000) {
    return { session: current, refreshed: false, clearCookie: false };
  }

  const refreshResult = await firebaseRefreshToken(current.refreshToken);
  if (!refreshResult.ok) {
    const isPermanent = PERMANENT_ERRORS.some((err) =>
      refreshResult.code.includes(err),
    );
    return { session: null, refreshed: false, clearCookie: isPermanent };
  }

  const next: SessionPayload = {
    uid: refreshResult.data.uid || current.uid,
    email: current.email,
    idToken: refreshResult.data.idToken,
    refreshToken: refreshResult.data.refreshToken,
    expiresAt: Date.now() + refreshResult.data.expiresIn * 1000,
  };
  return { session: next, refreshed: true, clearCookie: false };
}
