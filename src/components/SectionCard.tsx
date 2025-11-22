import type { CourseSection } from "@/data/course";

interface Props {
  section: CourseSection;
}

export function SectionCard({ section }: Props) {
  return (
    <section
      id={section.anchor}
      className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-500/5 transition duration-300 hover:border-cyan-400/40"
    >
      <header className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Segment {section.id.toString().padStart(2, "0")}
          </p>
          <h3 className="mt-1 text-2xl font-semibold text-white">
            {section.title}
          </h3>
        </div>
        <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-200">
          {section.duration} min
        </span>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Objectifs pédagogiques
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            {section.goals.map((goal) => (
              <li key={goal} className="flex gap-2">
                <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-cyan-300" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-1">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Plan détaillé
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            {section.outline.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-cyan-300/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-1">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Notes de l&apos;enseignant
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            {section.speakerNotes.map((note) => (
              <li key={note} className="flex gap-2">
                <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-white/40" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {section.liveDemo && (
        <div className="mt-8 rounded-2xl border border-cyan-400/40 bg-cyan-400/5 p-6 text-sm text-cyan-100">
          <h4 className="font-semibold uppercase tracking-wide text-cyan-200">
            Démonstration guidée · {section.liveDemo.title}
          </h4>
          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <div>
              <h5 className="text-xs font-semibold uppercase text-cyan-300">
                Étapes clés
              </h5>
              <ol className="mt-2 space-y-2 text-slate-100">
                {section.liveDemo.steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/30 text-xs font-bold text-cyan-100">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            {section.liveDemo.commands && (
              <div className="space-y-4">
                {section.liveDemo.commands.map((block) => (
                  <div
                    key={block.label}
                    className="rounded-xl bg-black/60 p-4 font-mono text-xs text-slate-100 ring-1 ring-cyan-400/30"
                  >
                    <p className="mb-3 font-semibold uppercase tracking-wide text-cyan-300">
                      {block.label}
                    </p>
                    <pre className="overflow-x-auto whitespace-pre">
                      <code>
                        {block.lines.map((line) => `${line}\n`).join("")}
                      </code>
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

