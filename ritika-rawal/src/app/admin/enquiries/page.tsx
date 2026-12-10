import { connectDB } from "@/lib/db";
import { Enquiry } from "@/models";
import { plain, fmtDate } from "@/lib/utils";
import { updateEnquiry } from "../actions";
export default async function Page() {
  await connectDB(); const items = plain(await Enquiry.find().sort({ createdAt: -1 }).limit(100).lean()) as any[];
  return (<><h1 className="mb-6 text-2xl font-semibold">Enquiries</h1>{items.length === 0 && <p className="text-slate-600">No enquiries yet.</p>}
    <div className="space-y-4">{items.map((e) => (<form key={e._id} action={updateEnquiry} className="rounded-xl border border-slate-200 bg-white p-5"><input type="hidden" name="id" value={e._id} />
      <p className="font-semibold">{e.name} <span className="font-normal text-muted">· {e.email}{e.phone ? ` · ${e.phone}` : ""} · {fmtDate(e.createdAt)}</span></p><p className="text-sm text-muted">{e.topic}</p><p className="my-3 whitespace-pre-wrap text-sm">{e.message}</p>
      <div className="grid gap-3 sm:grid-cols-[160px_1fr_auto]"><select name="status" defaultValue={e.status} aria-label="Lead status" className="field"><option value="new">New</option><option value="contacted">Contacted</option><option value="in_progress">In progress</option><option value="closed">Closed</option></select>
        <input name="notes" defaultValue={e.followUpNotes} placeholder="Follow-up notes" aria-label="Follow-up notes" className="field" /><button className="btn-primary !py-2">Save</button></div></form>))}</div></>);
}
