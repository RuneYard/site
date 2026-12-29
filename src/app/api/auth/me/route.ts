import { NextResponse } from "next/server";
import {
  clearSessionCookie,
  getValidSession,
  setSessionCookie,
} from "@/lib/auth-session";
import {
  firebaseLookupAccount,
  firestoreReadProfile,
} from "@/lib/firebase-rest";

export async function GET() {
  const { session, refreshed, clearCookie } = await getValidSession();
  if (!session) {
    const res = NextResponse.json({ authenticated: false });
    if (clearCookie) clearSessionCookie(res);
    return res;
  }

  const account = await firebaseLookupAccount(session.idToken);
  if (!account) {
    const res = NextResponse.json({ authenticated: false });
    clearSessionCookie(res);
    return res;
  }

  const profile = await firestoreReadProfile(
    session.uid,
    session.idToken,
    account.email || session.email,
  );

  const res = NextResponse.json({
    authenticated: true,
    user: {
      uid: session.uid,
      email: account.email || session.email,
      emailVerified: account.emailVerified,
    },
    profile,
  });

  if (refreshed) {
    setSessionCookie(res, {
      ...session,
      email: account.email || session.email,
    });
  }
  return res;
}
