
"use client";

import { useState } from "react";

const presentations = [
  {
    id: 1,
    title: "Beyond the Classroom",
    description:
      'Explore the knowledge and insights shared in the "Beyond the Classroom" presentation.',
    file: "/presentations/Beyond_the_Classroom.pptx",
    type: "PPTX",
    category: "Education",
  },

  // Add more presentations below
  {
    id: 2,
    title: "Whole Child Education",
    description:
      "Understanding the importance of developing every aspect of a child's growth.",
    file: "/presentations/Whole_Child_Education.pptx",
    type: "PPTX",
    category: "Teacher Development",
  },

  {
    id: 3,
    title: "Learning and Teaching",
    description:
      "Explore modern teaching strategies and effective classroom practices.",
    file: "/presentations/Learning_and_Teaching.pdf",
    type: "PDF",
    category: "Learning",
  },
];

export default function PowerPointViewer() {
  const [selected, setSelected] = useState<
    (typeof presentations)[number] | null
  >(null);

  const isPowerPoint = (type: string) =>
    type === "PPT" || type === "PPTX";

  const getViewerUrl = (file: string) => {
    const fullUrl = `${window.location.origin}${file}`;

    return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
      fullUrl
    )}`;
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="mb-12 space-y-3 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Learning Resources
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
          Presentations & Learning Materials
        </h1>

        <p className="mx-auto max-w-2xl text-gray-600">
          Explore our collection of educational presentations and learning
          resources. Select any resource to preview or download it.
        </p>
      </div>

      {/* Resource Count */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          Available Resources
        </h2>

        <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
          {presentations.length} Resources
        </span>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {presentations.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >

            {/* Card Cover */}
            <div className="flex h-44 items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100">

              <div className="text-center">
                <div className="mb-3 text-5xl">
                  {item.type === "PDF" ? "📕" : "📊"}
                </div>

                <span className="rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 shadow-sm">
                  {item.type} Document
                </span>
              </div>

            </div>

            {/* Card Content */}
            <div className="space-y-4 p-6">

              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {item.category}
                </span>

                <h3 className="text-xl font-bold text-gray-900 transition group-hover:text-blue-600">
                  {item.title}
                </h3>

                <p className="line-clamp-3 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">

                <button
                  onClick={() => setSelected(item)}
                  className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Preview
                </button>

                <a
                  href={item.file}
                  download
                  className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                >
                  Download
                </a>

              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Preview Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6">

          <div className="flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b px-5 py-4">

              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold text-gray-900">
                  {selected.title}
                </h2>

                <p className="text-sm text-gray-500">
                  {selected.type} Presentation
                </p>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="rounded-lg px-3 py-2 text-2xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                aria-label="Close preview"
              >
                &times;
              </button>

            </div>

            {/* Document Viewer */}
            <div className="min-h-0 flex-1 overflow-auto bg-gray-100">

              <iframe
                key={selected.id}
                src={
                  isPowerPoint(selected.type)
                    ? getViewerUrl(selected.file)
                    : selected.file
                }
                className="h-[70vh] w-full bg-white"
                title={selected.title}
                allowFullScreen
              />

            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap justify-end gap-3 border-t p-4">

              <a
                href={selected.file}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              >
                Open File
              </a>

              <a
                href={selected.file}
                download
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Download
              </a>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
