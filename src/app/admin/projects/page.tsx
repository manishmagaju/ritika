import { connectDB } from "@/lib/db";
import { Project } from "@/models";
import { plain } from "@/lib/utils";
import { requireRole, ADMINS } from "@/lib/auth";
import { saveProject, toggleProject, deleteProject } from "../actions";
export default async function Page() {
  await requireRole(ADMINS); await connectDB(); const items = plain(await Project.find().sort({ createdAt: -1 }).lean()) as any[];
  return (<><h1 className="mb-6 text-2xl font-semibold">Projects</h1>
    <form action={saveProject} className="mb-10 max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold">Add a project</h2>
      <div><label className="label" htmlFor="title">Title</label><input id="title" name="title" required className="field" /></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="area">Section</label><select id="area" name="area" className="field"><option value="newanext">NewaNext</option><option value="entrepreneurship">Entrepreneurship</option><option value="education">Education</option></select></div>
        <div><label className="label" htmlFor="status">Status</label><select id="status" name="status" className="field"><option value="idea">Idea</option><option value="in_progress">In progress</option><option value="live">Live</option><option value="paused">Paused</option><option value="completed">Completed</option></select></div></div>
      <div><label className="label" htmlFor="description">Description</label><textarea id="description" name="description" rows={3} className="field" /></div>
      <div><label className="label" htmlFor="role">Ritika&apos;s role (only what is confirmed)</label><input id="role" name="role" className="field" /></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="tools">Tools (comma separated)</label><input id="tools" name="tools" className="field" /></div><div><label className="label" htmlFor="link">Website (https)</label><input id="link" name="link" className="field" /></div></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" /> Publish on the website</label><button className="btn-primary">Add project</button></form>
    {items.length === 0 ? <p className="text-slate-600">No projects yet.</p> : <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">{items.map((p) => (<li key={p._id} className="flex items-center justify-between gap-4 p-4"><div><p className="font-medium">{p.title}</p><p className="text-sm text-muted">{p.area} · {p.status} · {p.published ? "published" : "hidden"}</p></div>
      <div className="flex gap-4 text-sm"><form action={toggleProject}><input type="hidden" name="id" value={p._id} /><button className="text-royal hover:underline">{p.published ? "Unpublish" : "Publish"}</button></form><form action={deleteProject}><input type="hidden" name="id" value={p._id} /><button className="text-red-600 hover:underline">Delete</button></form></div></li>))}</ul>}</>);
}
