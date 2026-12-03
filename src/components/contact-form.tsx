"use client";

import { useState, type FormEvent } from "react";
import { GlassCard } from "@/components/glass-card";
import { inquiryTypes, site, type InquiryType } from "@/lib/site";

type Status = "idle" | "sending" | "error" | "sent";

function mailtoHref(fields: {
  name: string;
  email: string;
  type: string;
  quantity: string;
  message: string;
}) {
  const subject = encodeURIComponent(`Ajánlatkérés — ${fields.type || "Díj"} — ${fields.name}`);
  const body = encodeURIComponent(
    [
      `Név: ${fields.name}`,
      `E-mail: ${fields.email}`,
      fields.type ? `Típus: ${fields.type}` : null,
      fields.quantity ? `Darabszám: ${fields.quantity}` : null,
      "",
      fields.message,
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return `mailto:${site.email}?subject=${subject}&body=${body}`;
}

export function ContactForm({
  initialType = "Állatportré",
}: {
  initialType?: InquiryType;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      type: String(data.get("type") ?? "").trim(),
      quantity: String(data.get("quantity") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      website: String(data.get("website") ?? "").trim(),
    };

    if (!fields.name || !fields.email || !fields.message) {
      setStatus("error");
      setError("A név, az e-mail és az üzenet megadása szükséges.");
      setFallbackHref(null);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      setStatus("error");
      setError("Kérjük, érvényes e-mail címet adj meg.");
      setFallbackHref(null);
      return;
    }

    setStatus("sending");
    setError("");
    setFallbackHref(null);

    try {
      const response = await fetch("/api/kapcsolat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
      });
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        setStatus("error");
        setError(
          payload?.error ??
            "Az üzenetet most nem tudtuk elküldeni. Próbáld újra, vagy írj közvetlenül e-mailben.",
        );
        setFallbackHref(mailtoHref(fields));
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setError("Nincs kapcsolat a szerverrel. Próbáld újra, vagy írj közvetlenül e-mailben.");
      setFallbackHref(mailtoHref(fields));
    }
  }

  if (status === "sent") {
    return (
      <GlassCard className="p-8 sm:p-10">
        <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
          Elküldve
        </p>
        <h2 className="mt-4 font-display text-3xl">Köszönjük.</h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-muted">
          Megkaptuk az elképzelésed, és a megadott e-mail címre válaszolunk. A
          fotókat erre a levélre válaszolva, vagy közvetlenül ide tudod
          csatolni:{" "}
          <a className="text-foreground underline decoration-line-strong" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </GlassCard>
    );
  }

  const field =
    "mt-2 w-full rounded-sm border border-line bg-background/70 px-3.5 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/70 focus:border-accent";

  return (
    <GlassCard as="form" onSubmit={onSubmit} className="relative p-6 sm:p-8" aria-busy={status === "sending"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          Név
          <input name="name" autoComplete="name" className={field} required />
        </label>
        <label className="block text-sm">
          E-mail
          <input
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            required
          />
        </label>
        <label className="block text-sm">
          Mire készül
          <select key={initialType} name="type" className={field} defaultValue={initialType}>
            {inquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm sm:col-span-2">
          Darabszám (ha tudod)
          <input name="quantity" inputMode="numeric" className={field} placeholder="pl. 1, 12, 50" />
        </label>
        <label className="block text-sm sm:col-span-2">
          Az állat, az alkalom, a név, a tervezett átadás
          <textarea name="message" rows={6} className={`${field} resize-y`} required />
        </label>
      </div>

      <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        Weboldal
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      {status === "error" ? (
        <p className="mt-4 text-sm text-accent-soft" role="alert">
          {error}{" "}
          {fallbackHref ? (
            <a className="text-foreground underline decoration-line-strong" href={fallbackHref}>
              Megnyitom a levelezőprogramban
            </a>
          ) : null}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink transition-colors hover:bg-accent-soft disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Küldés…" : "Elküldöm az elképzelést"}
        </button>
        <p className="max-w-xs text-xs leading-5 text-muted">
          Az üzenet a műhely postafiókjába érkezik. A fotókat a válaszlevélben
          tudod csatolni. Személyes adatot csak az ajánlatadáshoz használunk.
        </p>
      </div>
    </GlassCard>
  );
}
