export default function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="wrap py-14 md:py-20">
        <h1 className="max-w-3xl text-3xl font-semibold sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed text-slate-600">{intro}</p>}
      </div>
    </div>
  );
}
