import { keyResources } from "@/data/course";

export function ResourceList() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
      <header className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-white">
          Ressources de référence
        </h2>
        <p className="text-sm text-slate-300">
          Sélection de documents pour approfondir ou compléter la séance.
        </p>
      </header>

      <ul className="mt-6 space-y-5">
        {keyResources.map((resource) => (
          <li
            key={resource.title}
            className="group rounded-2xl border border-white/5 bg-black/40 p-5 transition hover:border-cyan-300/40 hover:bg-slate-900/80"
          >
            <h3 className="text-lg font-semibold text-cyan-200">
              {resource.title}
            </h3>
            <p className="mt-2 text-sm text-slate-200">{resource.description}</p>
            <a
              href={resource.url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition group-hover:text-cyan-100"
            >
              Consulter la ressource
              <span aria-hidden>→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

