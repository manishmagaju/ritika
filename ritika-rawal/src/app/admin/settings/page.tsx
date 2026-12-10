import { getSettings } from "@/lib/content";
import { requireRole, ADMINS } from "@/lib/auth";
import { saveSettings } from "../actions";
const T = (rows: { min: number; band: number }[]) => rows.map((r) => `${r.min} | ${r.band}`).join("\n");
const F = ({ n, l, v, rows }: { n: string; l: string; v?: string; rows?: number }) => (<div><label className="label" htmlFor={n}>{l}</label>{rows ? <textarea id={n} name={n} rows={rows} defaultValue={v} className="field font-mono" /> : <input id={n} name={n} defaultValue={v} className="field" />}</div>);
export default async function Page({ searchParams }: { searchParams: { saved?: string } }) {
  await requireRole(ADMINS); const s = await getSettings();
  return (<><h1 className="mb-6 text-2xl font-semibold">Website settings</h1>{searchParams.saved && <p role="status" className="mb-4 rounded bg-green-50 p-3 text-sm text-green-800">Saved.</p>}
    <form action={saveSettings} className="max-w-2xl space-y-4">
      <F n="siteName" l="Site name" v={s.siteName} /><F n="contactEmail" l="Contact email" v={s.contactEmail} /><div className="grid gap-4 sm:grid-cols-2"><F n="contactPhone" l="Phone" v={s.contactPhone} /><F n="whatsapp" l="WhatsApp number (with country code)" v={s.whatsapp} /></div>
      <F n="location" l="Location" v={s.location} /><F n="seoTitle" l="SEO title" v={s.seoTitle} /><F n="seoDescription" l="SEO description" v={s.seoDescription} />
      <F n="bookingWeekdays" l="Bookable weekdays (0 = Sunday … 6 = Saturday)" v={s.bookingWeekdays.join(",")} /><F n="bookingSlots" l="Time slots (HH:mm, comma separated)" v={s.bookingSlots.join(", ")} />
      <p className="text-sm text-muted">Band conversion tables: minimum correct answers | band. These are indicative practice tables; check them against current official guidance.</p>
      <F n="bandListening" l="Listening" v={T(s.bandListening)} rows={8} /><F n="bandReadingAcademic" l="Reading, Academic" v={T(s.bandReadingAcademic)} rows={8} /><F n="bandReadingGeneral" l="Reading, General Training" v={T(s.bandReadingGeneral)} rows={8} />
      <button className="btn-primary">Save settings</button></form></>);
}
