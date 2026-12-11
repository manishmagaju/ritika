
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ritika Rawal | Co-Founder of NewaNext",
  description:
    "Discover Ritika Rawal's journey as co-founder of NewaNext, a technology company in Nepal. Explore technology initiatives, business development, collaboration and projects.",
  alternates: {
    canonical: "/newanext",
  },
  openGraph: {
    title: "Ritika Rawal | Co-Founder of NewaNext",
    description:
      "Explore Ritika Rawal's role as co-founder of NewaNext, her involvement in technology-driven initiatives, business development and projects in Nepal.",
    url: "/newanext",
    siteName: "Ritika Rawal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ritika Rawal | Co-Founder of NewaNext",
    description:
      "Discover Ritika Rawal's work with NewaNext, a technology company in Nepal, and explore projects and initiatives.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const FOCUS_AREAS = [
  {
    title: "Business Development",
    description:
      "Contributing to business planning, identifying opportunities and supporting the development of technology-driven initiatives.",
  },
  {
    title: "Technology Initiatives",
    description:
      "Participating in initiatives that bring technology, practical solutions and digital opportunities together.",
  },
  {
    title: "Collaboration",
    description:
      "Working with people, coordinating ideas and supporting collaborative efforts towards shared objectives.",
  },
  {
    title: "Project Development",
    description:
      "Contributing to project planning, development activities and the execution of ideas.",
  },
  {
    title: "Education & Innovation",
    description:
      "Exploring opportunities to connect technology and education through practical learning initiatives.",
  },
  {
    title: "Growth & Execution",
    description:
      "Supporting continuous improvement through planning, implementation, evaluation and learning.",
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Building Ideas. Creating Opportunities."
        intro="Ritika Rawal is a co-founder of NewaNext, a technology company in Nepal. She participates in business development, technology-driven initiatives and project execution, contributing to the company's vision and growth."
      />

      <main className="wrap py-12">

        {/* Introduction */}
        <section className="mb-14 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            About Ritika's Work with NewaNext
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Building a technology company involves more than
            developing products and services. It requires
            planning, collaboration, understanding user needs
            and turning ideas into practical solutions.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            As a co-founder of NewaNext, Ritika participates
            in the company's entrepreneurial journey, working
            towards technology-driven initiatives and
            contributing to business development, coordination
            and project execution.
          </p>
        </section>

        {/* Company Introduction */}
        <section
          className="mb-16 rounded-xl border border-slate-200 border-t-4 border-t-gold bg-white p-6 sm:p-8"
          aria-labelledby="newanext-company"
        >
          <h2
            id="newanext-company"
            className="text-2xl font-semibold text-slate-900"
          >
            NewaNext
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            NewaNext is a technology company from Nepal
            focused on technology services, software
            development and digital solutions. Its vision
            is to explore practical technology opportunities
            and build solutions that create value.
          </p>

          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            NewaNext operates as a separate organisation
            with its own brand, identity and official
            digital presence.
          </p>

          <a
            href="https://newanext.com.np"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 inline-block"
          >
            Visit NewaNext Official Website
          </a>
        </section>

        {/* Areas of Contribution */}
        <section aria-labelledby="contribution-areas">
          <div className="mb-7">
            <h2
              id="contribution-areas"
              className="text-2xl font-semibold text-slate-900"
            >
              Areas of Contribution
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              Explore the key areas connected to Ritika's
              involvement in NewaNext and its technology
              and business initiatives.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FOCUS_AREAS.map((area) => (
              <article
                key={area.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-royal hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {area.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section
          className="mt-16"
          aria-labelledby="newanext-projects"
        >
          <div className="mb-7">
            <h2
              id="newanext-projects"
              className="text-2xl font-semibold text-slate-900"
            >
              Projects & Technology Initiatives
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              Explore projects and initiatives associated
              with NewaNext. These projects reflect areas
              of technology development, collaboration,
              innovation and practical problem-solving.
            </p>
          </div>

          <ProjectList area="newanext" />
        </section>

        {/* Philosophy */}
        <section className="mt-16 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            Building Technology with Purpose
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Technology creates opportunities to solve
            problems, improve processes and make information
            more accessible. Building meaningful solutions
            requires understanding real needs and combining
            creativity with consistent execution.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Through NewaNext, the focus is on exploring
            technology opportunities, developing practical
            ideas and contributing to initiatives that
            support digital growth.
          </p>
        </section>

        {/* Internal Links */}
        <section className="mt-16 rounded-2xl bg-slate-50 p-8">
          <h2 className="text-2xl font-semibold text-slate-900">
            Explore More
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Learn more about Ritika's professional journey,
            entrepreneurial interests and educational initiatives.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/about" className="btn-primary">
              About Ritika
            </Link>

            <Link
              href="/entrepreneurship"
              className="btn-ghost"
            >
              Entrepreneurship
            </Link>

            <Link href="/english" className="btn-ghost">
              English Learning
            </Link>

            <Link href="/ielts" className="btn-ghost">
              IELTS Mentorship
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
