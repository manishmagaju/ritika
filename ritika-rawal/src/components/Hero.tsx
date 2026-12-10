"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ProfileData } from "@/lib/content";

const LINES = [
  { text: "Educator by Passion.", bar: "bg-navy" },
  { text: "Entrepreneur by Vision.", bar: "bg-royal" },
  { text: "Builder by Action.", bar: "bg-gold" },
];

export default function Hero({ p }: { p: ProfileData }) {
  const reduce = useReducedMotion();
  return (
    <section className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <p className="mb-6 font-heading text-base font-medium text-muted">{p.name}</p>
        <h1 className="space-y-2 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
          {LINES.map((l, i) => (
            <motion.span key={l.text} className="flex items-center gap-4"
              initial={reduce ? false : { opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.18, duration: 0.6, ease: "easeOut" }}>
              <span aria-hidden className={`h-10 w-1.5 shrink-0 rounded-full sm:h-12 ${l.bar}`} />
              {l.text}
            </motion.span>
          ))}
        </h1>
        <p className="mt-8 max-w-xl font-serif text-xl leading-relaxed text-slate-700">{p.intro}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/about" className="btn-primary">Explore my journey</Link>
          <Link href="/english" className="btn-ghost">Explore English learning</Link>
        </div>
        <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {p.roles.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
      <div className="mx-auto w-full max-w-sm">
        {p.photoUrl ? (
          <Image src={p.photoUrl} alt={`Portrait of ${p.name}`} width={640} height={800} priority className="aspect-[4/5] w-full rounded-2xl object-cover" />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 text-center text-sm text-muted">
            Add Ritika&apos;s professional portrait in Admin → Profile → Photo URL.
          </div>
        )}
      </div>
    </section>
  );
}
