import { connectDB } from "@/lib/db";
import { Submission } from "@/models";
import { requireRole, STAFF } from "@/lib/auth";
import { plain, fmtDate } from "@/lib/utils";
import { reviewSubmission } from "../actions";
export default async function Page() {
  await requireRole(STAFF); await connectDB();
  const items = plain(await Submission.find().sort({ status: -1, createdAt: -1 }).limit(100).populate("student", "name email").populate("test", "title").lean()) as any[];
  return (<><h1 className="mb-6 text-2xl font-semibold">Student submissions</h1>{items.length === 0 && <p className="text-slate-600">No submissions yet.</p>}
    <div className="space-y-4">{items.map((x) => (<form key={x._id} action={reviewSubmission} className="rounded-xl border border-slate-200 bg-white p-5"><input type="hidden" name="id" value={x._id} />
      <p className="font-semibold">{x.student?.name} <span className="font-normal text-muted">· {x.test?.title || x.kind} · {fmtDate(x.createdAt)} · {x.status}</span></p>
      <p className="my-3 whitespace-pre-wrap rounded bg-paper p-3 text-sm">{x.text}</p>
      <label className="label" htmlFor={`fb-${x._id}`}>Mentor feedback (not an official IELTS assessment)</label><textarea id={`fb-${x._id}`} name="feedback" rows={4} defaultValue={x.feedback} className="field" /><button className="btn-primary mt-3 !py-2">Send feedback</button></form>))}</div></>);
}
