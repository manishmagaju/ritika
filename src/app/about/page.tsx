import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Timeline from "@/components/Timeline";
import { getProfile } from "@/lib/content";
export const revalidate = 60;
export const metadata: Metadata = { title: "About Ritika Rawal", description: "English educator, entrepreneur and co-founder of NewaNext.", alternates: { canonical: "/about" } };

const Block = ({ title, text }: { title: string; text?: string }) => text ? (
  <section className="py-6"><h2 className="mb-3 text-2xl font-semibold">{title}</h2>{text.split(/\n\n+/).map((t, i) => <p key={i} className="mb-4 max-w-2xl leading-relaxed text-slate-700">{t}</p>)}</section>
) : null;

export default async function About() {
  const p = await getProfile();
  return (
    <>
      <PageHeader title={`About ${p.name}`} intro={p.tagline} />
      <div className="wrap py-12">
        <Block title="Introduction" text={p.bio} />
        <Block title="Teaching philosophy" text={p.philosophy} />
        <Block title="Future vision" text={p.vision} />
        <section className="py-6"><h2 className="mb-6 text-2xl font-semibold">Journey</h2><Timeline items={p.timeline} /></section>
        <section className="py-6"><h2 className="mb-3 text-2xl font-semibold">Roles</h2><ul className="flex flex-wrap gap-2">{p.roles.map((r) => <li key={r} className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm">{r}</li>)}</ul></section>
        {p.cvUrl && <a href={p.cvUrl} className="btn-primary mt-6" target="_blank" rel="noopener noreferrer">Download CV</a>}
      </div>
    </>
  );
}
