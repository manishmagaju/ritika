
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import BandCalculator from "@/components/BandCalculator";
import { getSettings } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "IELTS Preparation in Nepal | Practice Tests & Mentorship",
  description:
    "Prepare for IELTS with Listening, Reading, Writing and Speaking practice, a free IELTS band score calculator, practice tests and personal mentorship in Nepal.",
  alternates: {
    canonical: "/ielts",
  },
  openGraph: {
    title: "IELTS Preparation in Nepal | Practice Tests & Mentorship",
    description:
      "Improve your IELTS preparation with practice tests, band score estimation and personal mentorship across all four IELTS skills.",
    url: "/ielts",
    siteName: "Ritika Rawal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Preparation in Nepal | Ritika Rawal",
    description:
      "Explore IELTS practice tests, band score estimation and mentorship for Listening, Reading, Writing and Speaking.",
  },
};

const IELTS_MODULES = [
  {
    title: "IELTS Listening",
    description:
      "Practise listening comprehension, identify key information and improve your ability to understand spoken English.",
    href: "/ielts/tests",
  },
  {
    title: "IELTS Reading",
    description:
      "Develop reading speed, comprehension and question-solving strategies through IELTS-style reading practice.",
    href: "/ielts/tests",
  },
  {
    title: "IELTS Writing",
    description:
      "Develop structured writing skills, improve vocabulary and practise expressing ideas clearly.",
    href: "/ielts/tests",
  },
  {
    title: "IELTS Speaking",
    description:
      "Build speaking confidence, improve fluency and practise expressing your ideas in English.",
    href: "/ielts/tests",
  },
];

export default async function Ielts() {
  const s = await getSettings();

  return (
    <>
      <PageHeader
        title="IELTS Preparation & Personal Mentorship"
        intro="Prepare for the IELTS examination with structured Listening, Reading, Writing and Speaking practice. Explore practice tests, estimate your IELTS band score and develop your English skills with personal mentorship."
      />

      <main className="wrap py-12">
        {/* Introduction */}
        <section className="mb-12 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            Prepare for IELTS with Structured Practice
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            IELTS (International English Language Testing System)
            assesses your English language proficiency through
            four skills: Listening, Reading, Writing and Speaking.
            Effective preparation involves understanding the test
            format, practising regularly and identifying areas
            that need improvement.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Explore IELTS learning resources, practise with
            IELTS-style questions and use our band score estimator
            to understand your practice performance.
          </p>
        </section>

        {/* Four IELTS Modules */}
        <section aria-labelledby="ielts-skills">
          <h2
            id="ielts-skills"
            className="mb-6 text-2xl font-semibold text-slate-900"
          >
            IELTS Preparation: Four Essential Skills
          </h2>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {IELTS_MODULES.map((module) => (
              <div
                key={module.title}
                className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-royal hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {module.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {module.description}
                </p>

                <Link
                  href={module.href}
                  className="mt-4 inline-block text-sm font-medium text-royal hover:underline"
                >
                  Explore practice →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Band Calculator */}
        <section
          className="mt-16"
          aria-labelledby="band-calculator"
        >
          <div className="mb-6">
            <h2
              id="band-calculator"
              className="text-2xl font-semibold text-slate-900"
            >
              Free IELTS Band Score Calculator
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              Estimate your IELTS Listening and Reading band scores
              using your practice test results. Select the
              appropriate Academic or General Training reading
              module to calculate an estimated band score.
            </p>
          </div>

          <BandCalculator
            listening={s.bandListening}
            academic={s.bandReadingAcademic}
            general={s.bandReadingGeneral}
          />

          <p className="mt-4 text-sm leading-6 text-slate-500">
            This calculator provides estimated scores based on
            configured conversion data. Actual IELTS scores are
            determined by official IELTS assessment procedures.
          </p>
        </section>

        {/* Practice Tests */}
        <section className="mt-16 rounded-2xl bg-slate-50 p-8">
          <h2 className="text-2xl font-semibold text-slate-900">
            IELTS Practice Tests Online
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            Regular practice can help you become familiar with
            IELTS question formats, manage your time and identify
            areas for improvement. Use available practice tests
            to evaluate your progress and build confidence.
          </p>

          <Link
            href="/ielts/tests"
            className="btn-primary mt-6 inline-block"
          >
            Explore IELTS Practice Tests
          </Link>
        </section>

        {/* Mentorship */}
        <section className="mt-16 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            Personal IELTS Mentorship
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Personal mentorship can help IELTS learners identify
            weaknesses, develop effective preparation strategies
            and improve their English communication skills.
            An assessment of your current abilities can help
            you understand which areas need more attention.
          </p>

          <Link
            href="/book"
            className="btn-primary mt-6 inline-block"
          >
            Book an IELTS Assessment
          </Link>
        </section>

        {/* Preparation Information */}
        <section className="mt-16 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            How to Prepare for IELTS
          </h2>

          <h3 className="mt-8 text-xl font-semibold text-slate-900">
            Improve Listening Skills
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Practise listening to different English accents,
            identifying important details and understanding
            conversations. Review your incorrect answers to
            recognise common mistakes.
          </p>

          <h3 className="mt-8 text-xl font-semibold text-slate-900">
            Develop Reading Skills
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Work on reading comprehension, skimming, scanning
            and understanding unfamiliar vocabulary. Practise
            answering questions within the allocated time.
          </p>

          <h3 className="mt-8 text-xl font-semibold text-slate-900">
            Strengthen Writing Skills
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Practise organising ideas, writing coherent
            paragraphs and using appropriate vocabulary.
            Focus on grammar, task response and clarity.
          </p>

          <h3 className="mt-8 text-xl font-semibold text-slate-900">
            Build Speaking Confidence
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Practise answering questions in complete sentences,
            explaining your opinions and speaking naturally.
            Regular practice can improve fluency and confidence.
          </p>
        </section>

        {/* Important Disclaimer */}
        <section className="mt-12 rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Important Information
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Practice materials and band score estimates provided
            on this website are for educational purposes only.
            They are not official IELTS examination materials.
            Mentor feedback is not an official examiner
            assessment, and this website is not affiliated with
            or endorsed by IELTS, the British Council, IDP IELTS
            or Cambridge University Press & Assessment.
          </p>
        </section>

        {/* Final CTA */}
        <section className="mt-16 rounded-2xl bg-slate-900 px-6 py-12 text-center text-white">
          <h2 className="text-2xl font-semibold">
            Start Your IELTS Preparation Today
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Take your first step towards better English
            proficiency with IELTS practice resources and
            personal guidance.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/ielts/tests"
              className="btn-primary"
            >
              Start Practising
            </Link>

            <Link
              href="/book"
              className="btn-ghost"
            >
              Book an Assessment
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
