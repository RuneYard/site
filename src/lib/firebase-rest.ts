import type { Lang } from "@/lib/copy";

export const FIREBASE_PROJECT_ID =
  process.env.FIREBASE_PROJECT_ID || "runeyard-8f068";

export const FIREBASE_API_KEY =
  process.env.FIREBASE_API_KEY || "AIzaSyDTcinX60IQ7Vsg7HsciJsT44pvMymvXzY";

const AUTH_BASE = "https://identitytoolkit.googleapis.com/v1";
const SECURE_TOKEN_URL = `https://securetoken.googleapis.com/v1/token?key=${FIREBASE_API_KEY}`;
const FIRESTORE_DOC_BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/kullanicilar`;

export type SavedSealItem = {
  path: string;
  title: string;
  addedAt: number;
};

export type UserProfile = {
  isim: string;
  dogumTarihi: string;
  mail: string;
  kvkkOnayi: boolean;
  kayitTarihi: string;
  sonGuncelleme: string;
  defterim: SavedSealItem[];
  bultenOnayi: boolean;
  bultenKonulari: string[];
  dil: Lang;
};

export type FirebaseAuthResult = {
  uid: string;
  email: string;
  idToken: string;
  refreshToken: string;
  expiresIn: number;
};

export type FirebaseAuthError = {
  ok: false;
  code: string;
  status: number;
};

export type FirebaseAuthOk = {
  ok: true;
  data: FirebaseAuthResult;
};

function parseFirebaseErrorCode(payload: unknown, fallbackStatus: number): string {
  if (typeof payload === "object" && payload !== null && "error" in payload) {
    const err = (payload as { error?: { message?: unknown } }).error;
    if (typeof err?.message === "string" && err.message.trim()) {
      return err.message.split(" ")[0].split(":")[0].trim();
    }
  }
  return `HTTP_${fallbackStatus}`;
}

export function translateFirebaseError(code: string, lang: Lang): string {
  const map: Record<string, Record<Lang, string>> = {
    EMAIL_EXISTS: {
      tr: "Bu e-posta adresi zaten kayıtlı. Giriş yapmayı veya şifre sıfırlamayı deneyin.",
      en: "This email address is already registered. Try signing in or resetting your password.",
      sv: "Den här e-postadressen är redan registrerad. Försök logga in eller återställa lösenordet.",
    },
    INVALID_LOGIN_CREDENTIALS: {
      tr: "E-posta veya şifre hatalı.",
      en: "Incorrect email or password.",
      sv: "Fel e-postadress eller lösenord.",
    },
    INVALID_PASSWORD: {
      tr: "E-posta veya şifre hatalı.",
      en: "Incorrect email or password.",
      sv: "Fel e-postadress eller lösenord.",
    },
    EMAIL_NOT_FOUND: {
      tr: "E-posta veya şifre hatalı.",
      en: "Incorrect email or password.",
      sv: "Fel e-postadress eller lösenord.",
    },
    WEAK_PASSWORD: {
      tr: "Şifre en az 6 karakter olmalıdır.",
      en: "Password must be at least 6 characters long.",
      sv: "Lösenordet måste vara minst 6 tecken långt.",
    },
    INVALID_EMAIL: {
      tr: "Lütfen geçerli bir e-posta adresi girin.",
      en: "Please enter a valid email address.",
      sv: "Ange en giltig e-postadress.",
    },
    MISSING_EMAIL: {
      tr: "Lütfen e-posta adresinizi girin.",
      en: "Please enter your email address.",
      sv: "Ange din e-postadress.",
    },
    TOO_MANY_ATTEMPTS_TRY_LATER: {
      tr: "Çok fazla deneme yapıldı. Lütfen biraz bekleyip tekrar deneyin.",
      en: "Too many attempts. Please wait a moment and try again.",
      sv: "För många försök. Vänta en stund och försök igen.",
    },
    USER_DISABLED: {
      tr: "Bu hesap devre dışı bırakılmış.",
      en: "This account has been disabled.",
      sv: "Det här kontot har inaktiverats.",
    },
    CREDENTIAL_TOO_OLD_LOGIN_AGAIN: {
      tr: "Güvenlik için lütfen tekrar giriş yapıp yeniden deneyin.",
      en: "For security, please sign in again and retry.",
      sv: "Av säkerhetsskäl, logga in igen och försök på nytt.",
    },
  };

  if (map[code]) return map[code][lang];
  return lang === "en"
    ? "Could not complete request. Please try again."
    : lang === "sv"
      ? "Begäran kunde inte slutföras. Försök igen."
      : "İşlem şu an tamamlanamadı. Lütfen tekrar deneyin.";
}

async function authPost(
  endpoint: string,
  body: Record<string, unknown>,
  locale?: Lang,
): Promise<{ status: number; data: Record<string, unknown> }> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (locale) {
    headers["X-Firebase-Locale"] = locale;
  }
  const res = await fetch(`${AUTH_BASE}/${endpoint}?key=${FIREBASE_API_KEY}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
    cache: "no-store",
  });
  let data: Record<string, unknown> = {};
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    data = {};
  }
  return { status: res.status, data };
}

function toAuthResult(data: Record<string, unknown>, fallbackEmail: string): FirebaseAuthResult {
  return {
    uid: String(data.localId ?? ""),
    email: String(data.email ?? fallbackEmail),
    idToken: String(data.idToken ?? ""),
    refreshToken: String(data.refreshToken ?? ""),
    expiresIn: Number(data.expiresIn ?? 3600) || 3600,
  };
}

export async function firebaseSignUp(
  email: string,
  password: string,
): Promise<FirebaseAuthOk | FirebaseAuthError> {
  const { status, data } = await authPost("accounts:signUp", {
    email,
    password,
    returnSecureToken: true,
  });
  if (status !== 200 || !data.idToken) {
    return { ok: false, code: parseFirebaseErrorCode(data, status), status };
  }
  return { ok: true, data: toAuthResult(data, email) };
}

export async function firebaseSignIn(
  email: string,
  password: string,
): Promise<FirebaseAuthOk | FirebaseAuthError> {
  const { status, data } = await authPost("accounts:signInWithPassword", {
    email,
    password,
    returnSecureToken: true,
  });
  if (status !== 200 || !data.idToken) {
    return { ok: false, code: parseFirebaseErrorCode(data, status), status };
  }
  return { ok: true, data: toAuthResult(data, email) };
}

export async function firebaseRefreshToken(
  refreshToken: string,
): Promise<FirebaseAuthOk | FirebaseAuthError> {
  const res = await fetch(SECURE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }).toString(),
    cache: "no-store",
  });
  let data: Record<string, unknown> = {};
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    data = {};
  }
  if (res.status !== 200 || !data.id_token) {
    return {
      ok: false,
      code: parseFirebaseErrorCode(data, res.status),
      status: res.status,
    };
  }
  return {
    ok: true,
    data: {
      uid: String(data.user_id ?? ""),
      email: "",
      idToken: String(data.id_token),
      refreshToken: String(data.refresh_token ?? refreshToken),
      expiresIn: Number(data.expires_in ?? 3600) || 3600,
    },
  };
}

export async function firebaseLookupAccount(idToken: string): Promise<{
  ok: true;
  uid: string;
  email: string;
  emailVerified: boolean;
} | null> {
  const { status, data } = await authPost("accounts:lookup", { idToken });
  if (status !== 200 || !Array.isArray(data.users) || data.users.length === 0) {
    return null;
  }
  const u = data.users[0] as Record<string, unknown>;
  return {
    ok: true,
    uid: String(u.localId ?? ""),
    email: String(u.email ?? ""),
    emailVerified: Boolean(u.emailVerified),
  };
}

export async function firebaseSendPasswordReset(
  email: string,
  lang: Lang,
): Promise<{ ok: boolean; code?: string }> {
  const { status, data } = await authPost(
    "accounts:sendOobCode",
    {
      requestType: "PASSWORD_RESET",
      email,
    },
    lang,
  );
  if (status === 200) return { ok: true };
  const code = parseFirebaseErrorCode(data, status);
  // Do not leak whether an email address exists.
  if (code === "EMAIL_NOT_FOUND") return { ok: true };
  return { ok: false, code };
}

export async function firebaseSendEmailVerification(
  idToken: string,
  lang: Lang,
): Promise<{ ok: boolean; code?: string }> {
  const { status, data } = await authPost(
    "accounts:sendOobCode",
    {
      requestType: "VERIFY_EMAIL",
      idToken,
    },
    lang,
  );
  if (status === 200) return { ok: true };
  return { ok: false, code: parseFirebaseErrorCode(data, status) };
}

export async function firebaseDeleteAccount(
  idToken: string,
): Promise<{ ok: boolean; code?: string }> {
  const { status, data } = await authPost("accounts:delete", { idToken });
  if (status === 200) return { ok: true };
  return { ok: false, code: parseFirebaseErrorCode(data, status) };
}

export function emptyProfile(email = "", lang: Lang = "tr"): UserProfile {
  return {
    isim: "",
    dogumTarihi: "",
    mail: email,
    kvkkOnayi: false,
    kayitTarihi: "",
    sonGuncelleme: "",
    defterim: [],
    bultenOnayi: false,
    bultenKonulari: ["sky"],
    dil: lang,
  };
}

type FirestoreField = {
  stringValue?: string;
  booleanValue?: boolean;
};

function sanitizeSealsJson(raw?: string): SavedSealItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is SavedSealItem =>
          typeof item === "object" &&
          item !== null &&
          typeof item.path === "string" &&
          item.path.startsWith("/") &&
          typeof item.title === "string",
      )
      .slice(0, 200)
      .map((item) => ({
        path: item.path.slice(0, 240),
        title: item.title.slice(0, 240),
        addedAt: typeof item.addedAt === "number" ? item.addedAt : Date.now(),
      }));
  } catch {
    return [];
  }
}

export async function firestoreReadProfile(
  uid: string,
  idToken: string,
  fallbackEmail = "",
): Promise<UserProfile> {
  const res = await fetch(`${FIRESTORE_DOC_BASE}/${encodeURIComponent(uid)}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${idToken}` },
    cache: "no-store",
  });

  if (res.status === 404) {
    return emptyProfile(fallbackEmail);
  }
  if (res.status !== 200) {
    return emptyProfile(fallbackEmail);
  }

  let payload: { fields?: Record<string, FirestoreField> } = {};
  try {
    payload = (await res.json()) as { fields?: Record<string, FirestoreField> };
  } catch {
    return emptyProfile(fallbackEmail);
  }

  const f = payload.fields ?? {};
  const rawDil = f.dil?.stringValue;
  const dil: Lang = rawDil === "en" || rawDil === "sv" ? rawDil : "tr";
  const rawTopics = f.bulten_konulari?.stringValue ?? "";
  const bultenKonulari = rawTopics
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s === "sky" || s === "academy" || s === "apps");

  return {
    isim: f.isim?.stringValue ?? "",
    dogumTarihi: f.dogum_tarihi?.stringValue ?? "",
    mail: f.mail?.stringValue ?? fallbackEmail,
    kvkkOnayi: Boolean(f.kvkk_onayi?.booleanValue),
    kayitTarihi: f.kayit_tarihi?.stringValue ?? "",
    sonGuncelleme: f.son_guncelleme?.stringValue ?? "",
    defterim: sanitizeSealsJson(f.defterim_json?.stringValue),
    bultenOnayi: Boolean(f.bulten_onayi?.booleanValue),
    bultenKonulari: bultenKonulari.length > 0 ? bultenKonulari : ["sky"],
    dil,
  };
}

export type ProfilePatchInput = {
  isim?: string;
  dogumTarihi?: string;
  mail?: string;
  kvkkOnayi?: boolean;
  kayitTarihi?: string;
  defterim?: SavedSealItem[];
  bultenOnayi?: boolean;
  bultenKonulari?: string[];
  dil?: Lang;
};

export async function firestorePatchProfile(
  uid: string,
  idToken: string,
  patch: ProfilePatchInput,
): Promise<{ ok: boolean; status: number; errorBody?: string }> {
  const fields: Record<string, FirestoreField> = {
    son_guncelleme: { stringValue: new Date().toISOString() },
  };

  if (patch.isim !== undefined) {
    fields.isim = { stringValue: patch.isim.slice(0, 100) };
  }
  if (patch.dogumTarihi !== undefined) {
    fields.dogum_tarihi = { stringValue: patch.dogumTarihi.slice(0, 32) };
  }
  if (patch.mail !== undefined) {
    fields.mail = { stringValue: patch.mail.slice(0, 160) };
  }
  if (patch.kvkkOnayi !== undefined) {
    fields.kvkk_onayi = { booleanValue: patch.kvkkOnayi };
  }
  if (patch.kayitTarihi !== undefined) {
    fields.kayit_tarihi = { stringValue: patch.kayitTarihi };
  }
  if (patch.defterim !== undefined) {
    fields.defterim_json = { stringValue: JSON.stringify(patch.defterim.slice(0, 200)) };
  }
  if (patch.bultenOnayi !== undefined) {
    fields.bulten_onayi = { booleanValue: patch.bultenOnayi };
  }
  if (patch.bultenKonulari !== undefined) {
    const cleanTopics = patch.bultenKonulari.filter(
      (s) => s === "sky" || s === "academy" || s === "apps",
    );
    fields.bulten_konulari = {
      stringValue: (cleanTopics.length > 0 ? cleanTopics : ["sky"]).join(","),
    };
  }
  if (patch.dil !== undefined) {
    fields.dil = { stringValue: patch.dil };
  }

  const mask = Object.keys(fields)
    .map((k) => `updateMask.fieldPaths=${encodeURIComponent(k)}`)
    .join("&");

  const res = await fetch(
    `${FIRESTORE_DOC_BASE}/${encodeURIComponent(uid)}?${mask}`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${idToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ fields }),
      cache: "no-store",
    },
  );

  if (res.status === 200) {
    return { ok: true, status: 200 };
  }
  let errorBody = "";
  try {
    errorBody = await res.text();
  } catch {
    errorBody = "";
  }
  return { ok: false, status: res.status, errorBody };
}

export async function firestoreDeleteProfile(
  uid: string,
  idToken: string,
): Promise<{ ok: boolean; status: number }> {
  const res = await fetch(`${FIRESTORE_DOC_BASE}/${encodeURIComponent(uid)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${idToken}` },
    cache: "no-store",
  });
  return { ok: res.status === 200 || res.status === 404, status: res.status };
}
