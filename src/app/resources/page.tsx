import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { connectDB, dbConfigured } from "@/lib/db";
import { LearningMaterial } from "@/models";
import { plain } from "@/lib/utils";
export const revalidate = 60;
export const metadata: Metadata = { title: "Learning Resources", alternates: { canonical: "/resources" } };
export default async function Page() {
  let items: any[] = [];
  if (dbConfigured()) { try { await connectDB(); items = plain(await LearningMaterial.find({ published: true }).sort({ createdAt: -1 }).lean()); } catch {} }
  return (<><PageHeader title="Learning resources" /><div className="wrap py-12">
    {items.length ? <ul className="space-y-3">{items.map((m) => <li key={m._id}><a className="text-royal hover:underline" href={m.url} target="_blank" rel="noopener noreferrer">{m.title}</a><span className="ml-2 text-sm text-muted">{m.kind}</span></li>)}</ul> : <p className="text-slate-600">No resources are published yet.</p>}
  </div></>);
}
