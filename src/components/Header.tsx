"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/about", label: "About" },
  { href: "/english", label: "English" },
  { href: "/ielts", label: "IELTS" },
  { href: "/entrepreneurship", label: "Entrepreneurship" },
  { href: "/newanext", label: "NewaNext" },
  { href: "/blog", label: "Blog" },
  { href: "/presentations", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-paper/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-heading text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Ritika Rawal
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}
              className={cn("rounded-full px-3.5 py-2 text-sm transition-colors hover:text-royal", path.startsWith(n.href) ? "font-semibold text-royal" : "text-slate-600")}>
              {n.label}
            </Link>
          ))}
          <Link href="/book" className="btn-primary ml-3 !py-2">Book a session</Link>
        </nav>
        <button className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-slate-200 bg-paper lg:hidden">
          <div className="wrap flex flex-col py-3">
            {[...NAV, { href: "/book", label: "Book a session" }].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-base text-slate-700">{n.label}</Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
