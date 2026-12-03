import { clientKey, isRateLimited, isSameOrigin, parseInquiry, sendInquiry } from "@/lib/inquiry-mail";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "A küldés csak az oldalról indulhat." }, { status: 403 });
  }

  if (isRateLimited(clientKey(request))) {
    return Response.json(
      { error: "Rövid idő alatt túl sok üzenet érkezett erről a címről. Próbáld újra egy óra múlva." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Hiányos űrlap." }, { status: 400 });
  }

  const parsed = parseInquiry(payload);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  if (parsed.kind === "spam") {
    return Response.json({ ok: true });
  }

  const sent = await sendInquiry(parsed.value);
  if (!sent.ok) {
    return Response.json({ error: sent.error }, { status: sent.status });
  }

  return Response.json({ ok: true });
}
