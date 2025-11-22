import { macroAgenda } from "@/data/course";

export function Agenda() {
  return (
    <section className="rounded-3xl bg-slate-900/60 p-8 shadow-xl ring-1 ring-white/10">
      <h2 className="text-2xl font-semibold text-cyan-300">
        Fil conducteur (120 min)
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {macroAgenda.map((bloc) => (
          <article
            key={bloc.label}
            className="rounded-2xl border border-white/5 bg-slate-900/50 p-5"
          >
            <header className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold text-white">{bloc.label}</h3>
              <span className="text-sm font-medium text-cyan-200">
                {bloc.duration} min
              </span>
            </header>
            <ul className="mt-4 space-y-1 text-sm text-slate-300">
              {bloc.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-300/70" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

