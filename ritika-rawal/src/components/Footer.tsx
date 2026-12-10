import Link from "next/link";
import { getProfile, getSettings } from "@/lib/content";

export default async function Footer() {
  const [p, s] = await Promise.all([getProfile(), getSettings()]);
  return (
    <footer className="mt-24 bg-navy text-slate-300">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-heading text-xl font-semibold text-white">{p.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{p.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white">Explore</p>
          <ul className="space-y-2">
            {[["/english", "English learning"], ["/ielts", "IELTS mentorship"], ["/blog", "Blog"], ["/projects", "Projects"], ["/resources", "Learning resources"], ["/learn", "Student area"]].map(([h, l]) => (
              <li key={h}><Link className="hover:text-white" href={h}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white">Connect</p>
          <ul className="space-y-2">
            {s.contactEmail && <li><a className="hover:text-white" href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></li>}
            {p.socials.map((x) => <li key={x.url}><a className="hover:text-white" href={x.url} rel="noopener noreferrer" target="_blank">{x.label}</a></li>)}
            <li><a className="hover:text-white" href="https://newanext.com.np" rel="noopener noreferrer" target="_blank">NewaNext (company site)</a></li>
            <li><Link className="hover:text-white" href="/contact">Send an enquiry</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {p.name}. NewaNext is a separate company; this site is a personal brand.
      </div>
    </footer>
  );
}
