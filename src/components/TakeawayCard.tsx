import { printableTakeaways } from "@/data/course";

export function TakeawayCard() {
  return (
    <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/50 to-cyan-950/40 p-8">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">
            Supports imprimables
          </h2>
          <p className="text-sm text-slate-300">
            Utilisez ces fiches en annexe d&apos;un PDF ou d&apos;une présentation
            pour laisser une trace claire aux apprenants.
          </p>
        </div>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {printableTakeaways.map((takeaway) => (
          <article
            key={takeaway.title}
            className="rounded-2xl border border-cyan-400/30 bg-black/40 p-6 shadow-lg"
          >
            <h3 className="text-lg font-semibold text-cyan-200">
              {takeaway.title}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-100">
              {takeaway.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-cyan-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

