import { Agenda } from "@/components/Agenda";
import { NetworkDiagram } from "@/components/NetworkDiagram";
import { ResourceList } from "@/components/ResourceList";
import { SectionCard } from "@/components/SectionCard";
import { TakeawayCard } from "@/components/TakeawayCard";
import { courseMeta, courseSections } from "@/data/course";

export default function Home() {
  const diagrams = [
    {
      variant: "segmentation" as const,
      title: "Segmentation logique d'un switch d'accès",
      description:
        "VLAN 10 et VLAN 20 isolent Finance et RH tout en partageant le même matériel physique.",
    },
    {
      variant: "router" as const,
      title: "Routage inter-VLAN (router-on-a-stick)",
      description:
        "Gi0/0.X avec encapsulation 802.1Q fournit les passerelles par VLAN et assure la communication inter-segments.",
    },
    {
      variant: "campus" as const,
      title: "Architecture campus trois bâtiments",
      description:
        "Switch cœur L3 distribue plusieurs VLANs vers les bâtiments, data center et Wi-Fi invités via trunks agrégés.",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15)_0%,_rgba(15,23,42,0.9)_60%,_rgba(2,6,23,1)_100%)]" />
      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-16 lg:px-12">
        <header className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-cyan-300/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
              Support de cours magistral
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Virtual LAN (VLAN)&nbsp;: segmentation logique des réseaux
            </h1>
            <p className="max-w-2xl text-lg text-slate-200">
              {courseMeta.title} structuré minute par minute pour une séance de 2
              heures. Le contenu couvre les fondamentaux, la configuration
              multi-constructeurs, des études de cas et des schémas prêts à
              intégrer dans une présentation PowerPoint ou un PDF.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-slate-100">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="font-semibold text-white">
                  Durée totale : {courseMeta.totalDuration} min
                </p>
                <p className="text-slate-300">Séance magistrale + démonstration</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="font-semibold text-white">Public visé</p>
                <p className="text-slate-300">{courseMeta.targetAudience}</p>
              </div>
            </div>

            <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">
                Pré-requis
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {courseMeta.prerequisites.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-cyan-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-cyan-400/40 bg-cyan-500/10 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100">
                Compétences visées
              </h2>
              <ul className="mt-3 grid gap-2 text-sm text-cyan-50 sm:grid-cols-2">
                {courseMeta.learningOutcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-cyan-200" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <Agenda />
        </header>

        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
          <h2 className="text-2xl font-semibold text-white">Schémas réseau</h2>
          <p className="mt-2 text-sm text-slate-300">
            Trois représentations clés à insérer directement dans vos slides pour
            expliquer la segmentation VLAN, le routage inter-VLAN et une
            architecture campus prête pour la production.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {diagrams.map((diagram) => (
              <NetworkDiagram key={diagram.title} {...diagram} />
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-6">
          {courseSections.map((section) => (
            <SectionCard key={section.id} section={section} />
          ))}
        </div>

        <TakeawayCard />
        <ResourceList />
      </main>
    </div>
  );
}
