
"use client";

export default function PowerPointViewer() {
  const fileUrl =
    "https://ritika-alpha.vercel.app/presentations/Beyond_the_Classroom.pptx";

  const viewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
    fileUrl
  )}`;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 space-y-8">

      {/* Header */}
      <div className="space-y-3 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          Learning Resources
        </p>

        <h1 className="text-3xl font-bold md:text-4xl">
            Beyond the Classroom
        </h1>

        <p className="mx-auto max-w-2xl text-gray-600">
          Explore the presentation and understand the knowledge and insights shared in the "Beyond the Classroom" PowerPoint presentation. You can view it directly below or download it for offline access.
        </p>
      </div>

      {/* PowerPoint Viewer */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">

        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="font-semibold">
            Beyond the Classroom
          </h2>

          <span className="text-sm text-gray-500">
            PowerPoint Presentation
          </span>
        </div>

        <iframe
          src={viewerUrl}
          width="100%"
          height="650"
          className="w-full bg-gray-50"
          allowFullScreen
          title="Cause and Consequences Presentation"
        />
      </div>

      {/* Download Section */}
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">

        <a
          href="/presentations/Beyond_the_Classroom.pptx"
          download="Beyond_the_Classroom.pptx"
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Download Presentation
        </a>

        <a
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl border border-gray-300 px-7 py-3 font-semibold transition hover:bg-gray-100"
        >
          Open PowerPoint File
        </a>

      </div>

    </section>
  );
}
