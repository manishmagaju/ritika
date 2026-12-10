"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode, next = "/learn" }: { mode: "login" | "register"; next?: string }) {
  const router = useRouter(); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) { setErr(j.error || "Something went wrong."); setBusy(false); return; }
    router.push(mode === "login" && ["super_admin", "admin", "mentor"].includes(j.role) && next === "/learn" ? "/admin" : next); router.refresh();
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === "register" && <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="field" /></div>}
      <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" className="field" /></div>
      <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" required autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={mode === "register" ? 10 : 1} className="field" /></div>
      {mode === "register" && <div><label className="label" htmlFor="learningPath">Learning path</label><select id="learningPath" name="learningPath" className="field"><option value="general">General English</option><option value="spoken">Spoken English</option><option value="grammar">Grammar</option><option value="ielts">IELTS preparation</option></select></div>}
      <button className="btn-primary w-full" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}</button>
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    </form>
  );
}
