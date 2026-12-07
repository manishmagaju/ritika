import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import BandCalculator from "@/components/BandCalculator";
import { getSettings } from "@/lib/content";
export const revalidate = 60;
export const metadata: Metadata = { title: "IELTS Mentorship", description: "IELTS preparation and mentorship in Nepal: band score estimator and personal guidance.", alternates: { canonical: "/ielts" } };

export default async function Ielts() {
  const s = await getSettings();
  return (
    <>
      <PageHeader title="IELTS mentorship" intro="Preparation across Listening, Reading, Writing and Speaking, with personal guidance from a mentor." />
      <div className="wrap py-12">
        <div className="grid gap-5 md:grid-cols-4">{["Listening", "Reading", "Writing", "Speaking"].map((m) => <div key={m} className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-semibold">{m}</h2></div>)}</div>
        <h2 className="mb-4 mt-14 text-2xl font-semibold">Band score estimator</h2>
        <BandCalculator listening={s.bandListening} academic={s.bandReadingAcademic} general={s.bandReadingGeneral} />
        <p className="mt-10 max-w-2xl text-slate-600">Timed Listening, Reading and Writing practice tests are available. Speaking practice with recording is planned. Practice material on this site is not an official IELTS examination, and any mentor feedback is not an official examiner assessment.</p>
        <div className="mt-6 flex gap-3"><Link href="/ielts/tests" className="btn-primary">Take a practice test</Link><Link href="/book" className="btn-ghost">Book an IELTS assessment</Link></div>
      </div>
    </>
  );
}
