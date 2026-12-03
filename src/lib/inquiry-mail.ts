import { inquiryTypes, site, type InquiryType } from "@/lib/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

export type Inquiry = {
  name: string;
  email: string;
  type: InquiryType;
  quantity: string;
  message: string;
};

export type ParsedInquiry =
  | { ok: true; kind: "inquiry"; value: Inquiry }
  | { ok: true; kind: "spam" }
  | { ok: false; error: string };

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, max);
}

export function parseInquiry(input: unknown): ParsedInquiry {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Hiányos űrlap." };
  }

  const data = input as Record<string, unknown>;
  if (text(data.website, 200)) {
    return { ok: true, kind: "spam" };
  }

  const name = text(data.name, 80);
  const email = text(data.email, 160);
  const type = text(data.type, 40);
  const quantity = text(data.quantity, 40);
  const message = text(data.message, 4000);

  if (!name || !email || !message) {
    return { ok: false, error: "A név, az e-mail és az üzenet megadása szükséges." };
  }

  if (!EMAIL.test(email)) {
    return { ok: false, error: "Kérjük, érvényes e-mail címet adj meg." };
  }

  if (!inquiryTypes.includes(type as InquiryType)) {
    return { ok: false, error: "Válassz a listából, mire készül a darab." };
  }

  return {
    ok: true,
    kind: "inquiry",
    value: { name, email, type: type as InquiryType, quantity, message },
  };
}

export function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 1000) {
    const oldest = hits.keys().next().value;
    if (oldest) hits.delete(oldest);
  }
  return false;
}

export function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return ip;
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function sendInquiry(inquiry: Inquiry) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return {
      ok: false as const,
      status: 503,
      error:
        "Az e-mail küldés még nincs beállítva. Írj közvetlenül a műhely címére, vagy próbáld a levelezőprogramoddal.",
    };
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from =
    process.env.CONTACT_FROM_EMAIL || "Personal Awards Studio <onboarding@resend.dev>";

  const subject = `Ajánlatkérés — ${inquiry.type} — ${inquiry.name}`
    .replace(/[\r\n]+/g, " ")
    .slice(0, 180);

  const body = [
    `Név: ${inquiry.name}`,
    `E-mail: ${inquiry.email}`,
    `Típus: ${inquiry.type}`,
    inquiry.quantity ? `Darabszám: ${inquiry.quantity}` : null,
    "",
    inquiry.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email,
        subject,
        text: body,
      }),
    });
  } catch (error) {
    console.error("Resend request failed", error instanceof Error ? error.message : "unknown");
    return {
      ok: false as const,
      status: 502,
      error: "Az üzenetet most nem tudtuk elküldeni. Próbáld újra, vagy írj közvetlenül e-mailben.",
    };
  }

  if (!response.ok) {
    const detail = (await response.json().catch(() => null)) as { message?: string } | null;
    console.error("Resend rejected inquiry", response.status, detail?.message ?? "");
    return {
      ok: false as const,
      status: 502,
      error: "Az üzenetet most nem tudtuk elküldeni. Próbáld újra, vagy írj közvetlenül e-mailben.",
    };
  }

  return { ok: true as const };
}
