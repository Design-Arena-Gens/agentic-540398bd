type Quote = {
  speaker: string;
  line: string;
  aside?: string;
};

type SceneCardProps = {
  index: number;
  title: string;
  subtitle: string;
  mood: string;
  quotes: Quote[];
  highlight?: string;
};

export function SceneCard({
  index,
  title,
  subtitle,
  mood,
  quotes,
  highlight,
}: SceneCardProps) {
  return (
    <section className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/70 p-8 shadow-[0_16px_60px_-32px_rgba(15,23,42,0.45)] backdrop-blur-xl transition [&:nth-child(even)]:md:translate-x-10 dark:bg-slate-900/80">
      <div className="absolute left-6 top-6 flex size-14 items-center justify-center rounded-2xl border border-white/40 bg-white/80 text-2xl font-semibold text-purple-700 shadow-lg group-hover:scale-105 group-hover:bg-white dark:border-white/10 dark:bg-slate-800/90 dark:text-violet-300">
        {index.toString().padStart(2, "0")}
      </div>
      <div className="mt-20 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-500 dark:text-violet-300">
            {mood}
          </p>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            {subtitle}
          </p>
        </div>
        <ul className="space-y-4">
          {quotes.map((quote, i) => (
            <li
              key={i}
              className="rounded-2xl border border-slate-200/60 bg-white/80 p-4 shadow-sm transition group-hover:-translate-y-0.5 group-hover:border-purple-400/60 dark:border-white/10 dark:bg-slate-800/80"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {quote.speaker}
              </p>
              <p className="mt-2 text-lg font-medium text-slate-800 dark:text-slate-100">
                “{quote.line}”
              </p>
              {quote.aside ? (
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {quote.aside}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        {highlight ? (
          <div className="rounded-2xl border border-purple-200/60 bg-gradient-to-r from-purple-100/80 via-pink-100/70 to-orange-100/80 p-5 text-sm font-medium text-purple-900 shadow-sm dark:border-violet-500/30 dark:from-violet-900/50 dark:via-fuchsia-900/40 dark:to-amber-900/30 dark:text-violet-100">
            {highlight}
          </div>
        ) : null}
      </div>
    </section>
  );
}
