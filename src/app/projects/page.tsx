
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";
import Link from "next/link";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Projects & Professional Portfolio | Ritika Rawal",
  description:
    "Explore Ritika Rawal's projects, professional initiatives and work across education, entrepreneurship, technology and business development in Nepal.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Professional Portfolio | Ritika Rawal",
    description:
      "Discover Ritika Rawal's projects, educational initiatives, technology-related work and entrepreneurial activities.",
    url: "/projects",
    siteName: "Ritika Rawal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Professional Portfolio | Ritika Rawal",
    description:
      "Explore projects and professional initiatives by Ritika Rawal across education, technology and entrepreneurship.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Projects & Professional Portfolio"
        intro="Explore projects, initiatives and professional work by Ritika Rawal across education, entrepreneurship, technology and business development. Discover ideas, practical contributions and ongoing initiatives."
      />

      <main className="wrap py-12">

        {/* Introduction */}
        <section className="mb-14 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            Exploring Ideas Through Projects
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Projects provide opportunities to turn ideas
            into practical outcomes, develop new skills
            and solve real-world challenges. Each initiative
            represents a process of planning, collaboration,
            learning and execution.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            This portfolio brings together selected projects
            and initiatives associated with Ritika Rawal,
            highlighting different areas of professional
            interests, experiences and development.
          </p>
        </section>

        {/* Projects */}
        <section aria-labelledby="all-projects">
          <h2
            id="all-projects"
            className="mb-6 text-2xl font-semibold text-slate-900"
          >
            Projects & Initiatives
          </h2>

          <ProjectList />
        </section>

        {/* Areas of Work */}
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold text-slate-900">
            Areas of Work
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Education
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Educational initiatives, English learning
                resources and IELTS preparation.
              </p>
              <Link
                href="/english"
                className="mt-4 inline-block text-sm font-medium text-royal hover:underline"
              >
                Explore English Learning →
              </Link>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Entrepreneurship
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Business development, planning, operations
                and entrepreneurial initiatives.
              </p>
              <Link
                href="/entrepreneurship"
                className="mt-4 inline-block text-sm font-medium text-royal hover:underline"
              >
                Explore Entrepreneurship →
              </Link>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Technology
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Technology-driven initiatives and projects
                associated with NewaNext.
              </p>
              <Link
                href="/newanext"
                className="mt-4 inline-block text-sm font-medium text-royal hover:underline"
              >
                Explore NewaNext →
              </Link>
            </article>

          </div>
        </section>

        {/* Closing Section */}
        <section className="mt-16 rounded-2xl bg-slate-50 p-8">
          <h2 className="text-2xl font-semibold text-slate-900">
            Ideas, Learning and Continuous Growth
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            Professional growth comes through experience,
            experimentation and continuous improvement.
            This portfolio reflects an evolving journey
            of exploring ideas, contributing to initiatives
            and developing practical skills.
          </p>

          <Link
            href="/about"
            className="btn-primary mt-6 inline-block"
          >
            Learn More About Ritika
          </Link>
        </section>

      </main>
    </>
  );
}
