import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";
export const revalidate = 60;
export const metadata: Metadata = { title: "NewaNext Co-Founder", description: "Ritika Rawal is a co-founder of NewaNext, a technology company in Nepal.", alternates: { canonical: "/newanext" } };
export default function Page() {
  return (<><PageHeader title="Building ideas. Creating opportunities." intro="As a co-founder of NewaNext, Ritika participates in building and executing technology-driven initiatives, contributing to the company's vision and growth." />
    <div className="wrap py-12">
      <div className="mb-12 rounded-xl border border-slate-200 border-t-4 border-t-gold bg-white p-6 sm:p-8"><h2 className="text-xl font-semibold">NewaNext</h2>
        <p className="mt-2 max-w-2xl text-slate-600">NewaNext is a technology company. It is a separate organisation from this personal website, with its own brand and legal identity.</p>
        <a href="https://newanext.com.np" target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">Visit newanext.com.np</a></div>
      <h2 className="mb-6 text-2xl font-semibold">Projects and initiatives</h2><ProjectList area="newanext" /></div></>);
}
