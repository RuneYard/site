"use client";

import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import type { Lang } from "@/lib/copy";

function getAuthDomain(): string {
  if (process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN) {
    return process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  }
  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "www.runeyard.net" ||
      window.location.hostname === "runeyard.net")
  ) {
    return window.location.hostname;
  }
  return "runeyard-8f068.firebaseapp.com";
}

function getClientAuth() {
  const firebaseConfig = {
    apiKey:
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
      "AIzaSyDTcinX60IQ7Vsg7HsciJsT44pvMymvXzY",
    authDomain: getAuthDomain(),
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "runeyard-8f068",
  };
  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return getAuth(app);
}

export type SocialProviderName = "google" | "apple";

export type SocialAuthResult =
  | {
      ok: true;
      idToken: string;
      refreshToken: string;
      displayName: string;
      email: string;
    }
  | {
      ok: false;
      code: string;
      cancelled?: boolean;
    };

export async function signInWithProvider(
  providerName: SocialProviderName,
  lang: Lang,
): Promise<SocialAuthResult> {
  const auth = getClientAuth();
  auth.languageCode = lang;

  const provider =
    providerName === "google"
      ? (() => {
          const p = new GoogleAuthProvider();
          p.setCustomParameters({ prompt: "select_account" });
          return p;
        })()
      : (() => {
          const p = new OAuthProvider("apple.com");
          p.addScope("email");
          p.addScope("name");
          p.setCustomParameters({ locale: lang });
          return p;
        })();

  try {
    const cred = await signInWithPopup(auth, provider);
    const idToken = await cred.user.getIdToken(true);
    const refreshToken = cred.user.refreshToken || "";
    const displayName = cred.user.displayName || "";
    const email = cred.user.email || "";

    return {
      ok: true,
      idToken,
      refreshToken,
      displayName,
      email,
    };
  } catch (err) {
    const code =
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      typeof (err as { code?: unknown }).code === "string"
        ? (err as { code: string }).code
        : "auth/unknown";

    if (
      code === "auth/popup-closed-by-user" ||
      code === "auth/cancelled-popup-request"
    ) {
      return { ok: false, code, cancelled: true };
    }

    return { ok: false, code };
  } finally {
    // Keep server-side HttpOnly session cookie as the single source of truth.
    try {
      await signOut(auth);
    } catch {
      // ignore cleanup errors
    }
  }
}
