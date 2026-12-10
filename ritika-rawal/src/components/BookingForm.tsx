"use client";
import { useEffect, useState } from "react";

const SERVICES = [
  ["english-consultation", "English learning consultation"], ["ielts-assessment", "IELTS assessment"],
  ["mentorship", "Personal mentorship"], ["education-guidance", "General education guidance"],
];

export default function BookingForm() {
  const [date, setDate] = useState(""); const [slots, setSlots] = useState<string[]>([]); const [time, setTime] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle"); const [msg, setMsg] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    setTime(""); setSlots([]); if (!date) return;
    fetch(`/api/appointments?date=${date}`).then((r) => r.json()).then((j) => setSlots(j.slots || []));
  }, [date]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus("sending");
    const body = { ...Object.fromEntries(new FormData(e.currentTarget)), date, time };
    const res = await fetch("/api/appointments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await res.json().catch(() => ({}));
    if (res.ok) setStatus("ok"); else { setStatus("error"); setMsg(j.error || "Could not submit the request."); if (res.status === 409) setDate(date + ""); }
  }
  if (status === "ok") return <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-6 text-green-800">Request received for {date} at {time}. You will get a confirmation once it is approved.</p>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <div><label className="label" htmlFor="service">Service</label>
        <select id="service" name="service" required className="field">{SERVICES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="date">Date</label><input id="date" type="date" min={today} required className="field" value={date} onChange={(e) => setDate(e.target.value)} /></div>
        <div><label className="label" htmlFor="time">Time (Nepal time)</label>
          <select id="time" required className="field" value={time} onChange={(e) => setTime(e.target.value)} disabled={!date}>
            <option value="">{!date ? "Choose a date first" : slots.length ? "Choose a time" : "No times available"}</option>
            {slots.map((s) => <option key={s}>{s}</option>)}
          </select></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="bname">Name</label><input id="bname" name="name" required className="field" /></div>
        <div><label className="label" htmlFor="bemail">Email</label><input id="bemail" name="email" type="email" required className="field" /></div>
      </div>
      <div><label className="label" htmlFor="bphone">Phone (optional)</label><input id="bphone" name="phone" className="field" /></div>
      <div><label className="label" htmlFor="bmsg">What would you like help with?</label><textarea id="bmsg" name="message" rows={4} className="field" /></div>
      <button className="btn-primary" disabled={status === "sending" || !time}>{status === "sending" ? "Sending…" : "Request booking"}</button>
      {status === "error" && <p role="alert" className="text-sm text-red-600">{msg}</p>}
    </form>
  );
}
