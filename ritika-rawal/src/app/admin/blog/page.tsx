import Link from "next/link";
import { connectDB } from "@/lib/db";
import { BlogPost } from "@/models";
import { plain, fmtDate } from "@/lib/utils";
import { deletePost } from "../actions";
export default async function Page() {
  await connectDB(); const posts = plain(await BlogPost.find().sort({ updatedAt: -1 }).lean()) as any[];
  return (<><div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-semibold">Blog</h1><Link href="/admin/blog/new" className="btn-primary !py-2">New article</Link></div>
    {posts.length === 0 ? <p className="text-slate-600">No articles yet. Create the first one.</p> : <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">{posts.map((p) => (
      <li key={p._id} className="flex items-center justify-between gap-4 p-4"><div><Link className="font-medium hover:text-royal" href={`/admin/blog/${p._id}`}>{p.title}</Link><p className="text-sm text-muted">{p.status} · updated {fmtDate(p.updatedAt)}</p></div>
        <form action={deletePost}><input type="hidden" name="id" value={p._id} /><button className="text-sm text-red-600 hover:underline">Delete</button></form></li>))}</ul>}</>);
}
