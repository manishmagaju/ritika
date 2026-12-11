
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { GRAMMAR } from "@/lib/grammar";

export const metadata: Metadata = {
  title: "English Learning Resources & Grammar Practice | Ritika Rawal",
  description:
    "Improve your English with free grammar lessons, vocabulary, spoken English, writing, reading and communication resources. Explore practical English learning materials by Ritika Rawal.",
  alternates: {
    canonical: "/english",
  },
  openGraph: {
    title: "English Learning Resources & Grammar Practice | Ritika Rawal",
    description:
      "Explore free English grammar lessons, vocabulary, spoken English, writing and reading resources to improve your English skills.",
    url: "/english",
    siteName: "Ritika Rawal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "English Learning Resources | Ritika Rawal",
    description:
      "Learn English through grammar lessons, vocabulary, speaking, writing and reading practice.",
  },
};

const SUB = [
  {
    slug: "grammar",
    title: "English Grammar",
    description:
      "Learn English grammar through simple explanations, practical examples and interactive practice quizzes.",
  },
  {
    slug: "vocabulary",
    title: "English Vocabulary",
    description:
      "Build your English vocabulary with useful words, meanings, definitions and everyday examples.",
  },
  {
    slug: "spoken-english",
    title: "Spoken English",
    description:
      "Improve your spoken English with everyday conversations, useful expressions and speaking practice.",
  },
  {
    slug: "writing",
    title: "English Writing",
    description:
      "Develop English writing skills through paragraphs, essays, letters and practical writing exercises.",
  },
  {
    slug: "reading",
    title: "English Reading",
    description:
      "Improve reading comprehension through English passages, reading exercises and understanding activities.",
  },
  {
    slug: "communication",
    title: "Communication Skills",
    description:
      "Develop effective communication skills through interview preparation, public speaking and practical activities.",
  },
];

export default function English() {
  const grammarTopics = Object.entries(GRAMMAR);

  return (
    <>
      <PageHeader
        title="English Learning Resources"
        intro="Improve your English skills with practical learning resources covering grammar, vocabulary, spoken English, writing, reading and communication. Explore lessons, practice activities and interactive grammar quizzes designed to help you build confidence in English."
      />

      <main className="wrap py-12">
        {/* Introduction */}
        <section className="mb-12 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            Explore English Learning Resources
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Learning English becomes easier with regular practice
            and the right learning materials. Whether you want
            to improve your grammar, expand your vocabulary,
            develop speaking confidence or strengthen your
            writing skills, explore our English learning
            resources and practise at your own pace.
          </p>
        </section>

        {/* Learning Categories */}
        <section aria-labelledby="english-categories">
          <h2
            id="english-categories"
            className="mb-6 text-2xl font-semibold text-slate-900"
          >
            Explore English Skills
          </h2>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SUB.map((item) => (
              <Link
                key={item.slug}
                href={`/english/${item.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-6 transition hover:border-royal hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-slate-900 transition group-hover:text-royal">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

                <span className="mt-4 inline-block text-sm font-medium text-royal">
                  Explore resources →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Grammar Topics */}
        <section
          className="mt-16"
          aria-labelledby="grammar-topics"
        >
          <div className="mb-6">
            <h2
              id="grammar-topics"
              className="text-2xl font-semibold text-slate-900"
            >
              Practice English Grammar Online
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              Build a strong foundation in English grammar
              with topic-based lessons and practice activities.
              Choose a grammar topic to start learning and
              test your understanding.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {grammarTopics.map(([slug, grammar]) => (
              <Link
                key={slug}
                href={`/english/grammar/${slug}`}
                className="btn-ghost"
              >
                {grammar.title}
              </Link>
            ))}
          </div>
        </section>

        {/* English Learning Guide */}
        <section className="mt-16 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            How to Improve Your English Skills
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Improving English requires consistent practice
            across different language skills. Start with
            basic grammar, learn new vocabulary every day,
            practise speaking in everyday situations and
            develop your reading and writing abilities.
          </p>

          <h3 className="mt-8 text-xl font-semibold text-slate-900">
            Learn English Grammar
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            English grammar helps you understand how words
            and sentences work together. Study grammar topics
            through explanations, examples and exercises to
            improve sentence construction and accuracy.
          </p>

          <h3 className="mt-8 text-xl font-semibold text-slate-900">
            Build Your Vocabulary
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Learning new English words helps you express
            your thoughts more clearly. Practise word
            meanings, synonyms, antonyms and everyday
            expressions to expand your vocabulary.
          </p>

          <h3 className="mt-8 text-xl font-semibold text-slate-900">
            Develop Speaking and Writing Skills
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Regular speaking and writing practice can
            improve your confidence and communication.
            Practise everyday conversations, write short
            paragraphs and gradually develop more advanced
            English language skills.
          </p>
        </section>

        {/* Call to Action */}
        <section className="mt-16 rounded-2xl bg-slate-50 p-8 text-center">
          <h2 className="text-2xl font-semibold text-slate-900">
            Start Improving Your English Today
          </h2>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">
            Begin with English grammar practice and explore
            more learning resources as you develop your
            language skills.
          </p>

          <Link
            href="/english/grammar"
            className="btn-primary mt-6 inline-block"
          >
            Start Learning English
          </Link>
        </section>
      </main>
    </>
  );
}
