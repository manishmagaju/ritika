export default function Timeline({ items }: { items: { title: string; period?: string; body?: string }[] }) {
  return (
    <ol className="relative ml-3 border-l-2 border-slate-200">
      {items.map((t, i) => (
        <li key={i} className="mb-9 ml-7">
          <span aria-hidden className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-4 border-paper bg-royal" />
          {t.period && <p className="text-sm text-muted">{t.period}</p>}
          <h3 className="text-lg font-semibold">{t.title}</h3>
          {t.body && <p className="mt-1 max-w-2xl text-slate-600">{t.body}</p>}
        </li>
      ))}
    </ol>
  );
}
