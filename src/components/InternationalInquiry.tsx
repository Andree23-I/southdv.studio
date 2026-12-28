"use client";

import { useState, type FormEvent } from "react";

export default function InternationalInquiry() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"), email: data.get("email"),
          business: data.get("business"),
          notes: String(data.get("notes") || "") + attribution(),
          category: "International inquiry", plan: "Custom quote",
          contactPreference: "Email", language: "en",
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success || !(result.savedToCloud || result.savedLocally || result.emailSent || result.telegramSent)) {
        throw new Error("Unable to deliver inquiry");
      }
      setStatus("sent");
      const analytics = window as Window & { dataLayer?: Record<string, unknown>[] };
      analytics.dataLayer?.push({ event: "international_inquiry_success" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") return <p role="status" className="border-2 border-black bg-sky-50 p-6 font-bold">Thank you. Your inquiry has been received.</p>;
  const field = "mt-1 w-full border-2 border-zinc-400 bg-white px-3 py-2 text-black focus:border-sky-600 focus:outline-none";
  return <form onSubmit={submit} className="space-y-4 border-2 border-black p-5 shadow-[4px_4px_0_#000]">
    <label className="block font-bold">Your name<input className={field} name="name" required maxLength={100} autoComplete="name" /></label>
    <label className="block font-bold">Email address<input className={field} name="email" type="email" required maxLength={254} autoComplete="email" /></label>
    <label className="block font-bold">Company (optional)<input className={field} name="business" maxLength={150} autoComplete="organization" /></label>
    <label className="block font-bold">Project details<textarea className={field} name="notes" required minLength={10} maxLength={3000} rows={4} /></label>
    <p className="text-sm text-zinc-600">We use these details to respond to your inquiry. See our <a className="underline" href="/privacy-policy">privacy policy</a>.</p>
    <button disabled={status === "sending"} className="border-2 border-black bg-sky-500 px-5 py-3 font-bold disabled:opacity-60" type="submit">{status === "sending" ? "Sending…" : "Send inquiry"}</button>
    {status === "error" && <p role="alert" className="text-red-700">Your inquiry could not be confirmed. Please try again or email us directly.</p>}
  </form>;
}

function attribution() {
  const params = new URLSearchParams(window.location.search);
  const values = ["utm_source", "utm_medium", "utm_campaign"]
    .map((key) => params.get(key) ? `${key}=${params.get(key)!.slice(0, 100)}` : "")
    .filter(Boolean);
  return values.length ? `\nCampaign: ${values.join(" | ")}` : "";
}
