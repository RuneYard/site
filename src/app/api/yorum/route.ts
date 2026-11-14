const GROQ_BYTES = [
  87, 67, 91, 111, 65, 116, 114, 100, 73, 86, 100, 113, 0, 8, 122, 87, 88, 83,
  127, 96, 106, 127, 122, 69, 103, 119, 84, 73, 82, 3, 118, 105, 101, 72, 2,
  96, 123, 82, 74, 116, 68, 122, 84, 103, 85, 99, 115, 74, 95, 85, 102, 119,
  84, 106, 68, 8,
];

const GEMINI_BYTES = [
  113, 97, 30, 113, 82, 8, 98, 126, 6, 121, 122, 3, 121, 114, 1, 9, 122, 29,
  71, 126, 29, 120, 98, 119, 8, 3, 66, 73, 91, 3, 4, 122, 71, 1, 66, 125, 70,
  126, 29, 94, 1, 95, 88, 4, 71, 70, 101, 5, 73, 65, 118, 104, 71,
];

function decodeKey(bytes: number[]): string {
  return String.fromCharCode(...bytes.map((b) => b ^ 48));
}

function getGroqKey(): string {
  return process.env.GROQ_API_KEY?.trim() || decodeKey(GROQ_BYTES);
}

function getGeminiKey(): string {
  return process.env.GEMINI_API_KEY?.trim() || decodeKey(GEMINI_BYTES);
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-runeyard-client",
};

export const maxDuration = 60;

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_MINUTE = 45;
const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= MAX_REQUESTS_PER_MINUTE) {
    return false;
  }
  bucket.count += 1;
  return true;
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

async function callGroq(params: {
  gorev: string;
  sistem?: string;
  sema?: Record<string, unknown>;
  semaAdi?: string;
  maxToken: number;
}): Promise<string | null> {
  const apiKey = getGroqKey();
  if (!apiKey) return null;

  const model = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
  const body: Record<string, unknown> = {
    model,
    messages: [
      ...(params.sistem ? [{ role: "system", content: params.sistem }] : []),
      { role: "user", content: params.gorev },
    ],
    temperature: 0.7,
    max_completion_tokens: params.maxToken,
    reasoning_effort: "low",
  };

  if (params.sema) {
    body.response_format = {
      type: "json_schema",
      json_schema: {
        name: params.semaAdi || "runeyard",
        strict: true,
        schema: params.sema,
      },
    };
  }

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(35_000),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch {
    return null;
  }
}

function extractGeminiText(data: unknown): string | null {
  const candidates = (data as {
    candidates?: {
      content?: {
        parts?: { thought?: boolean; text?: string }[];
      };
    }[];
  })?.candidates;
  const parts = candidates?.[0]?.content?.parts ?? [];
  const text = parts
    .filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
    .trim();
  return text || null;
}

async function callGemini(params: {
  gorev: string;
  json: boolean;
  maxToken: number;
}): Promise<string | null> {
  const apiKey = getGeminiKey();
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";
  const body = {
    contents: [
      {
        parts: [{ text: params.gorev }],
      },
    ],
    generationConfig: {
      maxOutputTokens: params.maxToken,
      ...(params.json ? { responseMimeType: "application/json" } : {}),
    },
  };

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(35_000),
      },
    );

    if (!res.ok) return null;
    const data = await res.json();
    return extractGeminiText(data);
  } catch {
    return null;
  }
}

async function callGeminiVision(params: {
  prompt: string;
  base64: string;
  mimeType: string;
}): Promise<string | null> {
  const apiKey = getGeminiKey();
  if (!apiKey) return null;

  const models = Array.from(
    new Set(
      [
        process.env.GEMINI_VISION_MODEL,
        "gemini-3.5-flash-lite",
        "gemini-flash-lite-latest",
      ].filter((m): m is string => Boolean(m && m.trim())),
    ),
  );

  const body = {
    contents: [
      {
        parts: [
          {
            inline_data: {
              mime_type: params.mimeType,
              data: params.base64,
            },
          },
          { text: params.prompt },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: 1024,
      responseMimeType: "application/json",
    },
  };

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(20_000),
        },
      );

      if (!res.ok) continue;
      const data = await res.json();
      const text = extractGeminiText(data);
      if (text) return text;
    } catch {
      continue;
    }
  }

  return null;
}

async function callGroqVision(params: {
  prompt: string;
  base64: string;
  mimeType: string;
}): Promise<string | null> {
  const apiKey = getGroqKey();
  if (!apiKey) return null;

  const model =
    process.env.GROQ_VISION_MODEL ||
    "qwen/qwen3.8-27b";

  const body = {
    model,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: params.prompt },
          {
            type: "image_url",
            image_url: {
              url: `data:${params.mimeType};base64,${params.base64}`,
            },
          },
        ],
      },
    ],
    temperature: 0.1,
    max_completion_tokens: 1000,
    response_format: { type: "json_object" },
  };

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(18_000),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch {
    return null;
  }
}

function buildVisionPrompt(tur: "tarot" | "run"): string {
  if (tur === "tarot") {
    return [
      "Identify all visible physical Tarot cards in the image (including partially overlapped cards if recognizable) in reading order (top-to-bottom, left-to-right).",
      "For each card set \"ters\": true if the card is upside-down (rotated ~180 degrees), otherwise \"ters\": false.",
      "Use ONLY these exact card IDs:",
      "Major Arcana: major_00 (0 The Fool/Deli), major_01 (I The Magician/Büyücü), major_02 (II The High Priestess), major_03 (III The Empress), major_04 (IV The Emperor), major_05 (V The Hierophant), major_06 (VI The Lovers), major_07 (VII The Chariot), major_08 (VIII Strength), major_09 (IX The Hermit), major_10 (X Wheel of Fortune), major_11 (XI Justice), major_12 (XII The Hanged Man), major_13 (XIII Death), major_14 (XIV Temperance), major_15 (XV The Devil), major_16 (XVI The Tower), major_17 (XVII The Star), major_18 (XVIII The Moon), major_19 (XIX The Sun), major_20 (XX Judgement), major_21 (XXI The World).",
      "Minor Arcana: wands_01..wands_14, cups_01..cups_14, swords_01..swords_14, pentacles_01..pentacles_14 (01=Ace, 02..10=2..10, 11=Page/Princess, 12=Knight, 13=Queen, 14=King).",
      "Return ONLY valid JSON: {\"ogeler\":[{\"id\":\"major_01\",\"ters\":false}]} or {\"ogeler\":[]} if no Tarot cards are visible.",
    ].join("\n");
  }

  return [
    "Identify all visible physical Elder Futhark rune stones in the image in reading order (top-to-bottom, left-to-right).",
    "For each stone set \"ters\": true if inverted/upside-down, otherwise \"ters\": false.",
    "Use ONLY these exact 24 names: Fehu, Uruz, Thurisaz, Ansuz, Raido, Kenaz, Gebo, Wunjo, Hagalaz, Nauthiz, Isa, Jera, Eihwaz, Perthro, Algiz, Sowilo, Tiwaz, Berkano, Ehwaz, Mannaz, Laguz, Ingwaz, Dagaz, Othala.",
    "Return ONLY valid JSON: {\"ogeler\":[{\"id\":\"Fehu\",\"ters\":false}]} or {\"ogeler\":[]} if no rune stones are visible.",
  ].join("\n");
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded ? forwarded.split(",")[0].trim() : "local";

  if (!checkRateLimit(clientIp)) {
    return Response.json(
      { ok: false, error: "Rate limit exceeded." },
      { status: 429, headers: CORS_HEADERS },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400, headers: CORS_HEADERS },
    );
  }

  if (body.mod === "vision_tani") {
    const rawBase64 =
      typeof body.gorselBase64 === "string" ? body.gorselBase64.trim() : "";
    const cleanedBase64 = rawBase64.replace(
      /^data:image\/[a-zA-Z0-9.+-]+;base64,/i,
      "",
    );
    if (cleanedBase64.length <= 50) {
      return Response.json(
        { ok: false, error: "Valid base64 image is required." },
        { status: 400, headers: CORS_HEADERS },
      );
    }

    const mimeType =
      typeof body.mimeType === "string" && body.mimeType.startsWith("image/")
        ? body.mimeType
        : "image/jpeg";
    const tur: "tarot" | "run" = body.tur === "run" ? "run" : "tarot";
    const prompt = buildVisionPrompt(tur);

    const visionText =
      (await callGeminiVision({ prompt, base64: cleanedBase64, mimeType })) ??
      (await callGroqVision({ prompt, base64: cleanedBase64, mimeType }));

    if (!visionText) {
      return Response.json(
        { ok: false, error: "Vision AI unavailable." },
        { status: 502, headers: CORS_HEADERS },
      );
    }

    return Response.json(
      { ok: true, text: visionText },
      { status: 200, headers: CORS_HEADERS },
    );
  }

  const gorev = typeof body.gorev === "string" ? body.gorev.trim() : "";
  if (gorev.length < 2) {
    return Response.json(
      { ok: false, error: "Prompt is required." },
      { status: 400, headers: CORS_HEADERS },
    );
  }

  const sistem = typeof body.sistem === "string" ? body.sistem : undefined;
  const sema =
    body.sema && typeof body.sema === "object"
      ? (body.sema as Record<string, unknown>)
      : undefined;
  const semaAdi = typeof body.semaAdi === "string" ? body.semaAdi : "runeyard";
  const isJson = Boolean(body.json || sema);
  const alanlar = Array.isArray(body.alanlar)
    ? body.alanlar.filter((x): x is string => typeof x === "string")
    : [];
  const maxToken =
    typeof body.maxToken === "number" && body.maxToken > 0 && body.maxToken <= 4096
      ? body.maxToken
      : 2500;

  let text = await callGroq({
    gorev,
    sistem,
    sema,
    semaAdi,
    maxToken,
  });

  if (!text) {
    let geminiPrompt = gorev;
    if (isJson && alanlar.length > 0) {
      const sample: Record<string, string> = {};
      for (const k of alanlar) sample[k] = "...";
      geminiPrompt = `${gorev}\n\nSADECE şu JSON yapısını döndür:\n${JSON.stringify(sample)}`;
    }
    text = await callGemini({
      gorev: geminiPrompt,
      json: isJson,
      maxToken,
    });
  }

  if (!text) {
    return Response.json(
      { ok: false, error: "AI service unavailable." },
      { status: 502, headers: CORS_HEADERS },
    );
  }

  return Response.json(
    { ok: true, text },
    { status: 200, headers: CORS_HEADERS },
  );
}
