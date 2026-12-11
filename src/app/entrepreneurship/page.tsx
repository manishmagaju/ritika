
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProjectList from "@/components/ProjectList";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Entrepreneurship & Business Development | Ritika Rawal",
  description:
    "Explore Ritika Rawal's entrepreneurial journey, business development interests, leadership, project coordination, operations and professional projects in Nepal.",
  alternates: {
    canonical: "/entrepreneurship",
  },
  openGraph: {
    title: "Entrepreneurship & Business Development | Ritika Rawal",
    description:
      "Discover Ritika Rawal's approach to entrepreneurship, business planning, leadership, operations and project development.",
    url: "/entrepreneurship",
    siteName: "Ritika Rawal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Entrepreneurship | Ritika Rawal",
    description:
      "Explore business development, entrepreneurial projects, leadership and professional growth with Ritika Rawal.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const TOPICS = [
  {
    title: "Business Planning",
    description:
      "Understanding business goals, planning initiatives and identifying opportunities for sustainable development.",
  },
  {
    title: "Operations & Management",
    description:
      "Organising daily activities, coordinating responsibilities and supporting efficient business operations.",
  },
  {
    title: "Team Collaboration",
    description:
      "Working with people, sharing ideas and building productive relationships to achieve common objectives.",
  },
  {
    title: "Problem-Solving",
    description:
      "Identifying challenges, evaluating possible solutions and making practical decisions.",
  },
  {
    title: "Project Coordination",
    description:
      "Organising project activities, tracking progress and coordinating tasks from planning to execution.",
  },
  {
    title: "Leadership",
    description:
      "Developing leadership abilities through communication, responsibility, teamwork and decision-making.",
  },
];

export default function Page() {
  return (
    <>
      <PageHeader
        title="Entrepreneurship & Business Development"
        intro="Explore Ritika Rawal's entrepreneurial journey, business development interests and involvement in planning, development and operations. Discover projects, professional experiences and a growing approach to leadership and execution."
      />

      <main className="wrap py-12">

        {/* Introduction */}
        <section className="mb-16 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            Exploring Entrepreneurship and Business Development
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Entrepreneurship involves identifying opportunities,
            developing ideas and turning plans into meaningful
            initiatives. It requires a combination of creativity,
            planning, communication, leadership and consistent
            execution.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Ritika is involved in business planning, development
            and operations while working towards building English
            learning and IELTS mentorship initiatives. Her
            entrepreneurial interests focus on practical
            execution, collaboration and continuous improvement.
          </p>
        </section>

        {/* Entrepreneurial Focus Areas */}
        <section aria-labelledby="entrepreneurship-focus">
          <div className="mb-7">
            <h2
              id="entrepreneurship-focus"
              className="text-2xl font-semibold text-slate-900"
            >
              Entrepreneurial Focus Areas
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              The following areas represent important skills
              and responsibilities involved in developing
              and managing business initiatives.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((topic) => (
              <article
                key={topic.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-royal hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {topic.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {topic.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section
          className="mt-16"
          aria-labelledby="entrepreneurship-projects"
        >
          <div className="mb-7">
            <h2
              id="entrepreneurship-projects"
              className="text-2xl font-semibold text-slate-900"
            >
              Entrepreneurial Projects & Initiatives
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              Explore projects and initiatives related to
              business development, planning, education and
              professional growth. Each project represents
              an opportunity to learn, collaborate and turn
              ideas into practical outcomes.
            </p>
          </div>

          <ProjectList area="entrepreneurship" />
        </section>

        {/* Business Development */}
        <section className="mt-16 max-w-4xl">
          <h2 className="text-2xl font-semibold text-slate-900">
            Approach to Business Development
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            Developing a business requires more than an idea.
            It involves understanding customer needs, planning
            services, organising operations and continuously
            improving the way a business delivers value.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            An important part of this journey is connecting
            planning with execution. From developing concepts
            to coordinating activities, each stage provides
            opportunities to strengthen professional skills
            and gain practical experience.
          </p>

          <h3 className="mt-8 text-xl font-semibold text-slate-900">
            Learning Through Execution
          </h3>

          <p className="mt-3 leading-8 text-slate-600">
            Practical experience, teamwork and continuous
            learning are essential to entrepreneurial growth.
            Reviewing progress, learning from challenges and
            adapting strategies help develop a more effective
            approach to business development.
          </p>
        </section>

        {/* Professional Interests */}
        <section className="mt-16 rounded-2xl bg-slate-50 p-8">
          <h2 className="text-2xl font-semibold text-slate-900">
            Building Ideas into Meaningful Initiatives
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            Entrepreneurship is an ongoing journey of learning,
            experimentation and improvement. Through business
            development, education initiatives and project
            coordination, the focus remains on developing
            practical ideas and creating meaningful value.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="btn-primary"
            >
              Learn More About Ritika
            </Link>

            <Link
              href="/book"
              className="btn-ghost"
            >
              Get in Touch
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
