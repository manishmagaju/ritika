"use client";
import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle"); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await res.json().catch(() => ({}));
    if (res.ok) { setState("ok"); (e.target as HTMLFormElement).reset(); } else { setState("error"); setMsg(j.error || "Something went wrong. Please try again."); }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Name</label><input id="name" name="name" required className="field" /></div>
        <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="field" /></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="phone">Phone (optional)</label><input id="phone" name="phone" className="field" /></div>
        <div><label className="label" htmlFor="topic">Topic</label>
          <select id="topic" name="topic" className="field"><option>English learning</option><option>IELTS preparation</option><option>Mentorship</option><option>Collaboration</option><option>Other</option></select></div>
      </div>
      <div><label className="label" htmlFor="message">Message</label><textarea id="message" name="message" rows={5} required minLength={10} className="field" /></div>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button className="btn-primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      {state === "ok" && <p role="status" className="text-sm text-green-700">Message sent. Ritika will reply by email.</p>}
      {state === "error" && <p role="alert" className="text-sm text-red-600">{msg}</p>}
    </form>
  );
}
