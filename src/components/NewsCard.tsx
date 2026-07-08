interface NewsCardProps {
  source: string;
  headline: string;
  summary: string;
  category: string;
}

export function NewsCard({
  source,
  headline,
  summary,
  category,
}: NewsCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-mcf-navy/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mcf-green/30 hover:shadow-lg hover:shadow-mcf-navy/5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="rounded-full bg-mcf-navy/5 px-3 py-1 text-xs font-semibold text-mcf-navy">
          {source}
        </span>
        <span className="text-xs font-medium text-mcf-green">{category}</span>
      </div>
      <h3 className="font-display text-lg font-semibold leading-snug text-mcf-navy">
        {headline}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/70">
        {summary}
      </p>
    </article>
  );
}
