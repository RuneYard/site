import type { Lang } from "@/lib/copy";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "İstek okunamadı." }, { status: 400 });
  }

  const email =
    typeof body === "object" &&
    body !== null &&
    "email" in body &&
    typeof body.email === "string"
      ? body.email.trim().toLowerCase()
      : "";

  const name =
    typeof body === "object" &&
    body !== null &&
    "name" in body &&
    typeof body.name === "string"
      ? body.name.trim().slice(0, 80)
      : "";

  const interest =
    typeof body === "object" &&
    body !== null &&
    "interest" in body &&
    typeof body.interest === "string"
      ? body.interest.trim().slice(0, 40)
      : "sky";

  const lang: Lang =
    typeof body === "object" &&
    body !== null &&
    "lang" in body &&
    (body.lang === "en" || body.lang === "sv" || body.lang === "tr")
      ? body.lang
      : "tr";

  if (!EMAIL_RE.test(email) || email.length > 160) {
    return Response.json(
      {
        error:
          lang === "en"
            ? "Please enter a valid email address."
            : lang === "sv"
              ? "Ange en giltig e-postadress."
              : "Lütfen geçerli bir e-posta adresi girin.",
      },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          interest,
          lang,
          source: "runeyard.net",
          subscribedAt: new Date().toISOString(),
        }),
      });
      return Response.json({ ok: true, mode: "webhook" });
    } catch {
      // fall through gracefully
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  const resendAudience = process.env.RESEND_AUDIENCE_ID;
  if (resendKey && resendAudience) {
    try {
      const res = await fetch(
        `https://api.resend.com/audiences/${resendAudience}/contacts`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            first_name: name || undefined,
            unsubscribed: false,
          }),
        },
      );
      if (res.ok) {
        return Response.json({ ok: true, mode: "resend" });
      }
    } catch {
      // fall through gracefully
    }
  }

  return Response.json({ ok: true, mode: "local" });
}
