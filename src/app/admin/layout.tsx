import Link from "next/link";
import { requireRole, STAFF } from "@/lib/auth";
import LogoutButton from "@/components/LogoutButton";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
const NAV = [["/admin", "Overview"], ["/admin/profile", "Profile"], ["/admin/lesson-plans", "Lesson plans"], ["/admin/tests", "IELTS tests"], ["/admin/submissions", "Submissions"], ["/admin/blog", "Blog"], ["/admin/projects", "Projects"], ["/admin/enquiries", "Enquiries"], ["/admin/appointments", "Appointments"], ["/admin/settings", "Settings"]];
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const s = await requireRole(STAFF);
  return (
    <div className="wrap grid gap-8 py-8 md:grid-cols-[200px_1fr]">
      <aside><p className="mb-1 text-sm text-muted">Signed in as</p><p className="mb-4 font-semibold">{s.name}</p>
        <nav aria-label="Admin" className="flex flex-wrap gap-1 md:flex-col">{NAV.map(([h, l]) => <Link key={h} href={h} className="rounded-lg px-3 py-2 text-sm hover:bg-white">{l}</Link>)}</nav>
        <div className="mt-4"><LogoutButton /></div></aside>
      <section>{children}</section>
    </div>
  );
}
