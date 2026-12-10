import { connectDB, dbConfigured } from "@/lib/db";
import { Project } from "@/models";
import { plain } from "@/lib/utils";

const STATUS: Record<string, string> = { idea: "Idea", in_progress: "In progress", live: "Live", paused: "Paused", completed: "Completed" };
export default async function ProjectList({ area }: { area?: "newanext" | "entrepreneurship" | "education" }) {
  let items: any[] = [];
  if (dbConfigured()) { try { await connectDB(); items = plain(await Project.find({ published: true, ...(area ? { area } : {}) }).sort({ order: 1, createdAt: -1 }).lean()); } catch {} }
  if (!items.length) return <p className="max-w-xl text-slate-600">No projects are published yet. Ritika can add them from Admin → Projects.</p>;
  return (
    <div className="grid gap-5 md:grid-cols-2">{items.map((p) => (
      <article key={p._id} className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-muted">{STATUS[p.status]}</p>
        <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{p.description}</p>
        {p.role && <p className="mt-3 text-sm"><strong>Role:</strong> {p.role}</p>}
        {p.tools?.length > 0 && <p className="mt-1 text-sm text-slate-600">{p.tools.join(", ")}</p>}
        {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-royal hover:underline">Visit project</a>}
      </article>))}</div>
  );
}
