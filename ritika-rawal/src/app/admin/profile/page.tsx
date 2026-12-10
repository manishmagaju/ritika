import { getProfile } from "@/lib/content";
import { requireRole, ADMINS } from "@/lib/auth";
import { saveProfile } from "../actions";
const F = ({ n, l, v, rows, hint }: { n: string; l: string; v?: string; rows?: number; hint?: string }) => (<div><label className="label" htmlFor={n}>{l}</label>{rows ? <textarea id={n} name={n} rows={rows} defaultValue={v} className="field" /> : <input id={n} name={n} defaultValue={v} className="field" />}{hint && <p className="mt-1 text-xs text-muted">{hint}</p>}</div>);
export default async function Page({ searchParams }: { searchParams: { saved?: string } }) {
  await requireRole(ADMINS); const p = await getProfile();
  return (<><h1 className="mb-6 text-2xl font-semibold">Profile</h1>{searchParams.saved && <p role="status" className="mb-4 rounded bg-green-50 p-3 text-sm text-green-800">Saved.</p>}
    <form action={saveProfile} className="max-w-2xl space-y-4">
      <F n="name" l="Name" v={p.name} /><F n="headline" l="Headline" v={p.headline} /><F n="tagline" l="Tagline" v={p.tagline} /><F n="intro" l="Hero introduction" v={p.intro} rows={3} />
      <F n="bio" l="About: personal introduction" v={p.bio} rows={6} hint="Separate paragraphs with a blank line." /><F n="philosophy" l="Teaching philosophy" v={p.philosophy} rows={5} /><F n="vision" l="Future vision" v={p.vision} rows={5} />
      <F n="photoUrl" l="Portrait URL (https, e.g. Cloudinary)" v={p.photoUrl} /><F n="cvUrl" l="CV download URL" v={p.cvUrl} />
      <div className="grid gap-4 sm:grid-cols-3"><F n="email" l="Email" v={p.email} /><F n="phone" l="Phone" v={p.phone} /><F n="location" l="Location" v={p.location} /></div>
      <F n="roles" l="Roles (one per line)" v={p.roles.join("\n")} rows={5} />
      <F n="socials" l="Social links (Label | https://url, one per line)" v={p.socials.map((s) => `${s.label} | ${s.url}`).join("\n")} rows={4} />
      <F n="timeline" l="Journey timeline (Title | Period | Description, one per line)" v={p.timeline.map((t) => `${t.title} | ${t.period} | ${t.body}`).join("\n")} rows={8} hint="Only add facts you can stand behind: dates, degrees and achievements appear publicly." />
      <button className="btn-primary">Save profile</button></form></>);
}
