import { connectDB, dbConfigured } from "@/lib/db";
import { BlogPost, Enquiry, Appointment, User, Course } from "@/models";
export default async function Overview() {
  if (!dbConfigured()) return <p>Database not connected.</p>;
  await connectDB();
  const [posts, drafts, enq, newEnq, appts, students, courses] = await Promise.all([
    BlogPost.countDocuments({ status: "published" }), BlogPost.countDocuments({ status: "draft" }), Enquiry.countDocuments(), Enquiry.countDocuments({ status: "new" }),
    Appointment.countDocuments({ status: "pending" }), User.countDocuments({ role: "student" }), Course.countDocuments({ published: true })]);
  const cards: [string, number][] = [["Published articles", posts], ["Draft articles", drafts], ["Enquiries (all)", enq], ["New enquiries", newEnq], ["Pending appointment requests", appts], ["Student registrations", students], ["Active courses", courses]];
  return (<><h1 className="mb-6 text-2xl font-semibold">Overview</h1><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cards.map(([l, n]) => <div key={l} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm text-muted">{l}</p><p className="text-3xl font-semibold">{n}</p></div>)}</div>
    <p className="mt-6 text-sm text-muted">All figures are read live from the database. Website visit analytics will appear once an analytics provider is configured.</p></>);
}
