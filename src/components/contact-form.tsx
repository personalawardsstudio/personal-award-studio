"use client";

import { useState, type FormEvent } from "react";
import { GlassCard } from "@/components/glass-card";
import { inquiryTypes, site, type InquiryType } from "@/lib/site";

type Status = "idle" | "error" | "sent";

export function ContactForm({
  initialType = "Állatportré",
}: {
  initialType?: InquiryType;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const type = String(data.get("type") ?? "").trim();
    const quantity = String(data.get("quantity") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("A név, az e-mail és az üzenet megadása szükséges.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setError("Kérjük, érvényes e-mail címet adj meg.");
      return;
    }

    const subject = encodeURIComponent(`Ajánlatkérés — ${type || "Díj"} — ${name}`);
    const body = encodeURIComponent(
      [
        `Név: ${name}`,
        `E-mail: ${email}`,
        type ? `Típus: ${type}` : null,
        quantity ? `Darabszám: ${quantity}` : null,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setError("");
  }

  if (status === "sent") {
    return (
      <GlassCard className="p-8 sm:p-10">
        <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
          Elküldve
        </p>
        <h2 className="mt-4 font-display text-3xl">Köszönjük.</h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-muted">
          Az e-mail kliensed megnyílt a kitöltött üzenettel. Ha mégsem, írj
          közvetlenül ide:{" "}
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
    <GlassCard as="form" onSubmit={onSubmit} className="p-6 sm:p-8">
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

      {status === "error" ? (
        <p className="mt-4 text-sm text-accent-soft" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
        >
          Elküldöm az elképzelést
        </button>
        <p className="max-w-xs text-xs leading-5 text-muted">
          Az űrlap az e-mail kliensedet nyitja meg. Személyes adatot csak az
          ajánlatadáshoz használunk.
        </p>
      </div>
    </GlassCard>
  );
}
