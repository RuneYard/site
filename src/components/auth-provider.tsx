"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Lang } from "@/lib/copy";
import {
  signInWithProvider,
  type SocialProviderName,
} from "@/lib/firebase-client";
import type { SavedSealItem, UserProfile } from "@/lib/firebase-rest";

export type AuthUser = {
  uid: string;
  email: string;
  emailVerified: boolean;
};

type AuthResult =
  | { ok: true }
  | { ok: false; error: string; code?: string; cancelled?: boolean };

type RegisterInput = {
  email: string;
  password: string;
  isim?: string;
  dogumTarihi?: string;
  kvkkOnayi: boolean;
  bultenOnayi?: boolean;
  bultenKonulari?: string[];
  lang: Lang;
};

type ProfileUpdate = Partial<{
  isim: string;
  dogumTarihi: string;
  defterim: SavedSealItem[];
  bultenOnayi: boolean;
  bultenKonulari: string[];
  dil: Lang;
}>;

type AuthContextValue = {
  user: AuthUser | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string, lang: Lang) => Promise<AuthResult>;
  loginWithProvider: (
    provider: SocialProviderName,
    lang: Lang,
  ) => Promise<AuthResult>;
  register: (input: RegisterInput) => Promise<AuthResult>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  updateProfile: (patch: ProfileUpdate) => Promise<AuthResult>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const SEALS_STORAGE_KEY = "runeyard_seals_v1";
const SEALS_EVENT = "runeyard-seals-change";

function readLocalSeals(): SavedSealItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SEALS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (s): s is SavedSealItem =>
        typeof s === "object" &&
        s !== null &&
        typeof s.path === "string" &&
        typeof s.title === "string",
    );
  } catch {
    return [];
  }
}

function mergeSeals(local: SavedSealItem[], remote: SavedSealItem[]): {
  merged: SavedSealItem[];
  needsCloudPush: boolean;
} {
  const byPath = new Map<string, SavedSealItem>();
  for (const item of remote) {
    byPath.set(item.path, item);
  }
  let needsCloudPush = false;
  for (const item of local) {
    const existing = byPath.get(item.path);
    if (!existing) {
      byPath.set(item.path, item);
      needsCloudPush = true;
    } else if ((item.addedAt || 0) > (existing.addedAt || 0)) {
      byPath.set(item.path, item);
      needsCloudPush = true;
    }
  }
  const merged = Array.from(byPath.values())
    .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0))
    .slice(0, 200);
  return { merged, needsCloudPush };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const suppressingLocalSyncRef = useRef(false);
  const userRef = useRef<AuthUser | null>(null);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const applyLocalSeals = useCallback((items: SavedSealItem[]) => {
    if (typeof window === "undefined") return;
    suppressingLocalSyncRef.current = true;
    try {
      window.localStorage.setItem(SEALS_STORAGE_KEY, JSON.stringify(items));
      window.dispatchEvent(new Event(SEALS_EVENT));
    } catch {
      // ignore storage errors
    } finally {
      window.setTimeout(() => {
        suppressingLocalSyncRef.current = false;
      }, 0);
    }
  }, []);

  const syncAfterAuth = useCallback(
    async (nextUser: AuthUser, nextProfile: UserProfile) => {
      setUser(nextUser);
      const local = readLocalSeals();
      const { merged, needsCloudPush } = mergeSeals(local, nextProfile.defterim || []);
      const hydratedProfile: UserProfile = { ...nextProfile, defterim: merged };
      setProfile(hydratedProfile);
      applyLocalSeals(merged);

      if (needsCloudPush) {
        try {
          await fetch("/api/profil", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ defterim: merged }),
          });
        } catch {
          // non-fatal sync retry on next change
        }
      }
    },
    [applyLocalSeals],
  );

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        authenticated?: boolean;
        user?: AuthUser;
        profile?: UserProfile;
      };
      if (data.authenticated && data.user && data.profile) {
        await syncAfterAuth(data.user, data.profile);
      } else {
        setUser(null);
        setProfile(null);
      }
    } catch {
      // keep existing state on transient error
    } finally {
      setLoading(false);
    }
  }, [syncAfterAuth]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then(async (data: {
        authenticated?: boolean;
        user?: AuthUser;
        profile?: UserProfile;
      } | null) => {
        if (cancelled) return;
        if (data?.authenticated && data.user && data.profile) {
          await syncAfterAuth(data.user, data.profile);
        } else {
          setUser(null);
          setProfile(null);
        }
      })
      .catch(() => {
        // ignore transient error
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [syncAfterAuth]);

  // Listen to local Defterim changes and push them straight to Firestore when signed in.
  useEffect(() => {
    let timer: number | null = null;
    function onSealsChange() {
      if (suppressingLocalSyncRef.current) return;
      if (!userRef.current) return;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(async () => {
        const latest = readLocalSeals();
        setProfile((prev) => (prev ? { ...prev, defterim: latest } : prev));
        try {
          await fetch("/api/profil", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ defterim: latest }),
          });
        } catch {
          // ignore transient failure
        }
      }, 450);
    }
    window.addEventListener(SEALS_EVENT, onSealsChange);
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener(SEALS_EVENT, onSealsChange);
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string, lang: Lang): Promise<AuthResult> => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, lang }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          user?: AuthUser;
          profile?: UserProfile;
        };
        if (!res.ok || !data.ok || !data.user || !data.profile) {
          return { ok: false, error: data.error || "Giriş yapılamadı." };
        }
        await syncAfterAuth(data.user, data.profile);
        return { ok: true };
      } catch {
        return { ok: false, error: "Bağlantı hatası. Lütfen tekrar deneyin." };
      }
    },
    [syncAfterAuth],
  );

  const loginWithProvider = useCallback(
    async (
      provider: SocialProviderName,
      lang: Lang,
    ): Promise<AuthResult> => {
      const social = await signInWithProvider(provider, lang);
      if (!social.ok) {
        if (social.cancelled) {
          return { ok: false, error: "", code: social.code, cancelled: true };
        }
        return { ok: false, error: social.code, code: social.code };
      }

      try {
        const res = await fetch("/api/auth/social", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            idToken: social.idToken,
            refreshToken: social.refreshToken,
            displayName: social.displayName,
            provider,
            lang,
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          user?: AuthUser;
          profile?: UserProfile;
        };
        if (!res.ok || !data.ok || !data.user || !data.profile) {
          return { ok: false, error: data.error || "Giriş yapılamadı." };
        }
        await syncAfterAuth(data.user, data.profile);
        return { ok: true };
      } catch {
        return {
          ok: false,
          error:
            lang === "en"
              ? "Connection error. Please try again."
              : lang === "sv"
                ? "Anslutningsfel. Försök igen."
                : "Bağlantı hatası. Lütfen tekrar deneyin.",
        };
      }
    },
    [syncAfterAuth],
  );

  const register = useCallback(
    async (input: RegisterInput): Promise<AuthResult> => {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          user?: AuthUser;
          profile?: UserProfile;
        };
        if (!res.ok || !data.ok || !data.user || !data.profile) {
          return { ok: false, error: data.error || "Kayıt oluşturulamadı." };
        }
        await syncAfterAuth(data.user, data.profile);
        return { ok: true };
      } catch {
        return { ok: false, error: "Bağlantı hatası. Lütfen tekrar deneyin." };
      }
    },
    [syncAfterAuth],
  );

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // clear local UI regardless
    }
    setUser(null);
    setProfile(null);
  }, []);

  const updateProfile = useCallback(
    async (patch: ProfileUpdate): Promise<AuthResult> => {
      try {
        const res = await fetch("/api/profil", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          profile?: UserProfile;
        };
        if (!res.ok || !data.ok || !data.profile) {
          return { ok: false, error: data.error || "Profil güncellenemedi." };
        }
        setProfile(data.profile);
        if (patch.defterim) {
          applyLocalSeals(data.profile.defterim);
        }
        return { ok: true };
      } catch {
        return { ok: false, error: "Bağlantı hatası. Lütfen tekrar deneyin." };
      }
    },
    [applyLocalSeals],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        login,
        loginWithProvider,
        register,
        logout,
        refresh,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthProvider missing");
  return ctx;
}
