"use client";

import { useState } from "react";
import { Send, Copy, Check } from "lucide-react";
import { site } from "@/data/site";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  const inputClass =
    "w-full rounded border border-ash bg-crypt px-4 py-3 text-sm text-bone transition focus:border-[var(--blood-bright)] focus:outline-none";
  const labelClass = "mb-2 block text-xs uppercase tracking-widest text-fog";

  if (status === "sent") {
    return (
      <div className="rounded border border-ash bg-crypt/60 p-6 text-sm text-bone">
        Thanks &mdash; your message is on its way. {site.name} will get back to you soon.
      </div>
    );
  }

  return (
    <div className="max-w-xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="company"
          value={form.company}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
        />
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Your email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
          />
        </div>

        {status === "error" ? (
          <p className="text-sm text-[var(--blood-bright)]">{errorMsg} Try again, or copy the email below.</p>
        ) : null}

        <button
          type="submit"
          disabled={status === "sending"}
          className="group relative mt-2 inline-flex items-center justify-center gap-2 overflow-hidden rounded border border-bone/80 px-7 py-3.5 text-sm uppercase tracking-widest text-bone transition-all duration-300 hover:border-[var(--blood-bright)] hover:shadow-[0_0_30px_-6px_var(--blood-bright)] disabled:pointer-events-none disabled:opacity-60"
        >
          <span className="relative z-10 flex items-center gap-2">
            {status === "sending" ? (
              "Sending…"
            ) : (
              <>
                Send message <Send size={15} />
              </>
            )}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-0 origin-left scale-x-0 bg-[var(--blood)] transition-transform duration-300 group-hover:scale-x-100"
          />
        </button>
      </form>

      <button
        onClick={copyEmail}
        className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-fog transition hover:text-bone"
      >
        {copied ? <Check size={13} className="text-[var(--blood-bright)]" /> : <Copy size={13} />}
        {copied ? "Copied" : `Or copy: ${site.email}`}
      </button>
    </div>
  );
}
