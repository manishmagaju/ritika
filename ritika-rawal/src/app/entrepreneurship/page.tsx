import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";
export const revalidate = 60;
export const metadata: Metadata = { title: "Entrepreneurship", description: "Ritika Rawal's entrepreneurial journey, projects and approach to execution.", alternates: { canonical: "/entrepreneurship" } };
const TOPICS = ["Business planning", "Operations and management", "Team collaboration", "Problem-solving", "Project coordination", "Leadership"];
export default function Page() {
  return (<><PageHeader title="Entrepreneurship" intro="Ritika is involved in business planning, development and operations, and is working toward her own English learning and IELTS mentorship business." />
    <div className="wrap py-12"><ul className="mb-12 flex flex-wrap gap-2">{TOPICS.map((t) => <li key={t} className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm">{t}</li>)}</ul>
      <h2 className="mb-6 text-2xl font-semibold">Projects</h2><ProjectList area="entrepreneurship" /></div></>);
}
