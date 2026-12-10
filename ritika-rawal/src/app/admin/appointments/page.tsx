import { connectDB } from "@/lib/db";
import { Appointment } from "@/models";
import { plain } from "@/lib/utils";
import { updateAppointment } from "../actions";
export default async function Page({ searchParams }: { searchParams: { error?: string } }) {
  await connectDB(); const items = plain(await Appointment.find().sort({ date: -1, time: 1 }).limit(100).lean()) as any[];
  return (<><h1 className="mb-6 text-2xl font-semibold">Appointments</h1>{searchParams.error && <p role="alert" className="mb-4 text-sm text-red-600">That time is already taken by another booking.</p>}
    {items.length === 0 && <p className="text-slate-600">No booking requests yet.</p>}
    <div className="space-y-4">{items.map((a) => (<form key={a._id} action={updateAppointment} className="rounded-xl border border-slate-200 bg-white p-5"><input type="hidden" name="id" value={a._id} />
      <p className="font-semibold">{a.service.replace(/-/g, " ")} <span className="font-normal text-muted">· {a.name} · {a.email}{a.phone ? ` · ${a.phone}` : ""}</span></p>{a.message && <p className="mt-1 text-sm">{a.message}</p>}
      <div className="mt-3 grid gap-3 sm:grid-cols-[150px_120px_150px_1fr_auto]"><input type="date" name="date" defaultValue={a.date} aria-label="Date" className="field" /><input type="time" name="time" defaultValue={a.time} aria-label="Time" className="field" />
        <select name="status" defaultValue={a.status} aria-label="Status" className="field"><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option><option value="cancelled">Cancelled</option></select>
        <input name="notes" defaultValue={a.notes} placeholder="Notes" aria-label="Notes" className="field" /><button className="btn-primary !py-2">Save</button></div></form>))}</div></>);
}
