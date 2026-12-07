import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { getSettings } from "@/lib/content";
export const revalidate = 60;
export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };
export default async function Page() {
  const s = await getSettings();
  return (<><PageHeader title="Contact" intro="Questions about English learning, IELTS or collaboration? Send a message." />
    <div className="wrap grid gap-12 py-12 lg:grid-cols-[1.4fr_1fr]"><ContactForm />
      <aside className="space-y-2 text-slate-700">{s.contactEmail && <p><a className="text-royal" href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></p>}{s.contactPhone && <p>{s.contactPhone}</p>}<p>{s.location}</p>
        {s.whatsapp && <a className="btn-ghost mt-3" href={`https://wa.me/${s.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>}</aside></div></>);
}
