"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Compass, Hammer } from "lucide-react";

const CARDS = [
  { id: "edu", title: "English Educator", bar: "border-t-navy", Icon: BookOpen, short: "Teaching English with clarity and care.",
    more: "Ritika teaches English at Proxima International Academy and is building English learning and IELTS mentorship resources.", href: "/english", cta: "English learning" },
  { id: "ent", title: "Entrepreneur", bar: "border-t-royal", Icon: Compass, short: "Turning ideas into plans, and plans into action.",
    more: "She is interested in business planning, operations, team collaboration and long-term education ventures.", href: "/entrepreneurship", cta: "Entrepreneurship" },
  { id: "cof", title: "Co-Founder of NewaNext", bar: "border-t-gold", Icon: Hammer, short: "Building technology-driven initiatives.",
    more: "As a co-founder of NewaNext, she contributes to the company's vision, planning and execution. NewaNext is a separate company.", href: "/newanext", cta: "NewaNext profile" },
];

export default function IdentityCards() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {CARDS.map(({ id, title, bar, Icon, short, more, href, cta }) => {
        const isOpen = open === id;
        return (
          <div key={id} className={`rounded-xl border border-slate-200 border-t-4 ${bar} bg-white p-6`}>
            <Icon className="mb-4 text-navy" size={26} aria-hidden />
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{short}</p>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="pt-3 text-sm leading-relaxed text-slate-700">{more}</p>
                  <Link href={href} className="mt-3 inline-block text-sm font-semibold text-royal hover:underline">{cta}</Link>
                </motion.div>
              )}
            </AnimatePresence>
            <button className="mt-4 text-sm font-medium text-royal" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : id)}>
              {isOpen ? "Show less" : "Read more"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
