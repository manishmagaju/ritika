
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

      {/* Left Content */}
      <div>
        <p className="mb-3 font-heading text-base font-medium text-muted">
          Official Personal Portfolio
        </p>

        {/* Primary SEO Heading */}
        <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          {p.name}
        </h1>

        {/* Animated Taglines */}
        <div className="space-y-2 text-3xl font-semibold leading-[1.15] sm:text-4xl lg:text-[3.2rem]">
          {LINES.map((l, i) => (
            <motion.div
              key={l.text}
              className="flex items-center gap-4"
              initial={reduce ? false : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.15 + i * 0.18,
                duration: 0.6,
                ease: "easeOut",
              }}
            >
              <span
                aria-hidden="true"
                className={`h-10 w-1.5 shrink-0 rounded-full sm:h-12 ${l.bar}`}
              />
              <span>{l.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Introduction */}
        <p className="mt-8 max-w-xl font-serif text-xl leading-relaxed text-slate-700">
          {p.intro}
        </p>

        {/* Navigation Buttons */}
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/about" className="btn-primary">
            Explore my journey
          </Link>

          <Link href="/english" className="btn-ghost">
            Explore English learning
          </Link>
        </div>

        {/* Professional Roles */}
        <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {p.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </div>

      {/* Profile Image */}
      <div className="mx-auto w-full max-w-sm">
        <Image
          src="/images/ritika-profile.jpg"
          alt={`${p.name} – professional portrait and personal portfolio`}
          width={640}
          height={800}
          priority
          sizes="(max-width: 768px) 100vw, 384px"
          className="aspect-[4/5] w-full rounded-2xl object-cover"
        />
      </div>

    </section>
  );
}
