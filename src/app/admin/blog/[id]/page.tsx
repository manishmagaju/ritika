import { connectDB } from "@/lib/db";
import { BlogPost } from "@/models";
import { plain } from "@/lib/utils";
import { savePost } from "../../actions";
export default async function Page({ params, searchParams }: { params: { id: string }; searchParams: { error?: string } }) {
  let p: any = {}; if (params.id !== "new") { await connectDB(); p = plain(await BlogPost.findById(params.id).lean()) || {}; }
  return (<><h1 className="mb-6 text-2xl font-semibold">{params.id === "new" ? "New article" : "Edit article"}</h1>{searchParams.error && <p role="alert" className="mb-4 text-sm text-red-600">A title and body are required.</p>}
    <form action={savePost} className="max-w-3xl space-y-4"><input type="hidden" name="id" value={params.id} />
      <div><label className="label" htmlFor="title">Title</label><input id="title" name="title" required defaultValue={p.title} className="field" /></div>
      <div><label className="label" htmlFor="excerpt">Excerpt</label><textarea id="excerpt" name="excerpt" rows={2} defaultValue={p.excerpt} className="field" /></div>
      <div><label className="label" htmlFor="body">Body</label><textarea id="body" name="body" rows={16} required defaultValue={p.body} className="field font-mono" /><p className="mt-1 text-xs text-muted">Blank line between paragraphs. Start a line with ## for a heading or ### for a subheading.</p></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="category">Category</label><input id="category" name="category" defaultValue={p.category} className="field" placeholder="e.g. IELTS Preparation" /></div><div><label className="label" htmlFor="tags">Tags (comma separated)</label><input id="tags" name="tags" defaultValue={(p.tags || []).join(", ")} className="field" /></div></div>
      <div><label className="label" htmlFor="featuredImage">Featured image URL</label><input id="featuredImage" name="featuredImage" defaultValue={p.featuredImage} className="field" /></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="seoTitle">SEO title</label><input id="seoTitle" name="seoTitle" defaultValue={p.seoTitle} className="field" /></div><div><label className="label" htmlFor="seoDescription">SEO description</label><input id="seoDescription" name="seoDescription" defaultValue={p.seoDescription} className="field" /></div></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="featured" defaultChecked={p.featured} /> Featured article</label>
      <div className="flex gap-3"><button name="status" value="draft" className="btn-ghost">Save draft</button><button name="status" value="published" className="btn-primary">Publish</button></div></form></>);
}
