interface DiagramProps {
  title: string;
  description: string;
  variant: "segmentation" | "router" | "campus";
}

function SegmentationDiagram() {
  return (
    <svg
      viewBox="0 0 520 240"
      className="h-52 w-full rounded-2xl bg-slate-950/80 p-5 text-slate-100"
    >
      <defs>
        <linearGradient id="vlan10" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="vlan20" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <rect
        x={40}
        y={30}
        width={200}
        height={170}
        rx={18}
        fill="url(#vlan10)"
        stroke="#0ea5e9"
        strokeWidth={2}
      />
      <text x={50} y={60} className="fill-white text-sm font-semibold">
        VLAN 10 — Finance
      </text>

      <rect
        x={280}
        y={30}
        width={200}
        height={170}
        rx={18}
        fill="url(#vlan20)"
        stroke="#7c3aed"
        strokeWidth={2}
      />
      <text x={290} y={60} className="fill-white text-sm font-semibold">
        VLAN 20 — RH
      </text>

      {[0, 1, 2].map((index) => (
        <g key={index} transform={`translate(60, ${90 + index * 40})`}>
          <rect
            width={70}
            height={28}
            rx={6}
            className="fill-slate-900"
            stroke="#38bdf8"
            strokeWidth={1.5}
          />
          <text
            x={35}
            y={18}
            textAnchor="middle"
            className="fill-slate-100 text-xs font-semibold"
          >
            PC{index + 1}
          </text>
          <line
            x1={70}
            y1={14}
            x2={150}
            y2={14}
            className="stroke-cyan-300"
            strokeWidth={1.5}
          />
        </g>
      ))}

      {[0, 1, 2].map((index) => (
        <g key={index} transform={`translate(300, ${90 + index * 40})`}>
          <rect
            width={70}
            height={28}
            rx={6}
            className="fill-slate-900"
            stroke="#a855f7"
            strokeWidth={1.5}
          />
          <text
            x={35}
            y={18}
            textAnchor="middle"
            className="fill-slate-100 text-xs font-semibold"
          >
            PC{index + 4}
          </text>
          <line
            x1={-50}
            y1={14}
            x2={0}
            y2={14}
            className="stroke-purple-400"
            strokeWidth={1.5}
          />
        </g>
      ))}

      <g transform="translate(210, 110)">
        <rect
          width={100}
          height={50}
          rx={12}
          className="fill-slate-800"
          stroke="#f8fafc"
          strokeWidth={1.5}
        />
        <text
          x={50}
          y={22}
          textAnchor="middle"
          className="fill-white text-xs font-semibold"
        >
          Switch L2
        </text>
        <text
          x={50}
          y={36}
          textAnchor="middle"
          className="fill-slate-300 text-[10px]"
        >
          CAM multi-VLAN
        </text>
      </g>
    </svg>
  );
}

function RouterDiagram() {
  return (
    <svg
      viewBox="0 0 560 240"
      className="h-56 w-full rounded-2xl bg-slate-950/80 p-5 text-slate-100"
    >
      <defs>
        <linearGradient id="vlan30" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fb923c" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      <g transform="translate(40, 30)">
        <rect
          width={160}
          height={70}
          rx={16}
          className="fill-slate-900"
          stroke="#38bdf8"
          strokeWidth={2}
        />
        <text
          x={80}
          y={30}
          textAnchor="middle"
          className="fill-white text-sm font-semibold"
        >
          VLAN 10
        </text>
        <text
          x={80}
          y={48}
          textAnchor="middle"
          className="fill-slate-300 text-xs"
        >
          192.168.10.0/24
        </text>
      </g>

      <g transform="translate(40, 140)">
        <rect
          width={160}
          height={70}
          rx={16}
          className="fill-slate-900"
          stroke="#a855f7"
          strokeWidth={2}
        />
        <text
          x={80}
          y={30}
          textAnchor="middle"
          className="fill-white text-sm font-semibold"
        >
          VLAN 20
        </text>
        <text
          x={80}
          y={48}
          textAnchor="middle"
          className="fill-slate-300 text-xs"
        >
          192.168.20.0/24
        </text>
      </g>

      <g transform="translate(360, 90)">
        <rect
          width={160}
          height={80}
          rx={18}
          fill="url(#vlan30)"
          stroke="#fb923c"
          strokeWidth={2}
        />
        <text
          x={80}
          y={28}
          textAnchor="middle"
          className="fill-white text-sm font-semibold"
        >
          VLAN 30 — Production
        </text>
        <text
          x={80}
          y={50}
          textAnchor="middle"
          className="fill-slate-900 text-xs font-semibold"
        >
          192.168.30.0/24
        </text>
      </g>

      <g transform="translate(220, 105)">
        <rect
          width={120}
          height={60}
          rx={14}
          className="fill-slate-800"
          stroke="#f1f5f9"
          strokeWidth={1.5}
        />
        <text
          x={60}
          y={22}
          textAnchor="middle"
          className="fill-white text-xs font-semibold"
        >
          Routeur
        </text>
        <text
          x={60}
          y={38}
          textAnchor="middle"
          className="fill-cyan-200 text-[10px] font-semibold"
        >
          Sub-interfaces Gi0/0.X
        </text>
      </g>

      <g className="stroke-slate-300 stroke-[3]">
        <line x1={200} y1={75} x2={220} y2={135} />
        <line x1={200} y1={205} x2={220} y2={165} />
        <line x1={340} y1={135} x2={360} y2={130} />
      </g>

      <g className="fill-slate-100 text-[9px] font-semibold">
        <text x={210} y={90}>
          Gi0/0.10
        </text>
        <text x={210} y={195}>
          Gi0/0.20
        </text>
        <text x={320} y={150}>
          Trunk 802.1Q
        </text>
      </g>
    </svg>
  );
}

function CampusDiagram() {
  return (
    <svg
      viewBox="0 0 620 240"
      className="h-56 w-full rounded-2xl bg-slate-950/80 p-5 text-slate-100"
    >
      <defs>
        <linearGradient id="core" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <g transform="translate(260, 95)">
        <rect
          width={120}
          height={60}
          rx={16}
          fill="url(#core)"
          stroke="#22d3ee"
          strokeWidth={2}
        />
        <text
          x={60}
          y={25}
          textAnchor="middle"
          className="fill-white text-sm font-semibold"
        >
          Cœur L3
        </text>
        <text
          x={60}
          y={43}
          textAnchor="middle"
          className="fill-slate-100 text-xs"
        >
          SVI + Routage
        </text>
      </g>

      {[
        { label: "Bâtiment A\n(VLAN 10/20)", x: 40, y: 40, color: "#38bdf8" },
        { label: "Bâtiment B\n(VLAN 30/40)", x: 40, y: 150, color: "#a855f7" },
        { label: "Data Center\n(VLAN Serveurs)", x: 460, y: 40, color: "#f97316" },
        { label: "Wi-Fi Invités\n(VLAN 99)", x: 460, y: 150, color: "#facc15" },
      ].map((site) => (
        <g key={site.label} transform={`translate(${site.x}, ${site.y})`}>
          <rect
            width={120}
            height={70}
            rx={16}
            className="fill-slate-900"
            stroke={site.color}
            strokeWidth={2}
          />
          <text
            x={60}
            y={30}
            textAnchor="middle"
            className="whitespace-pre-line fill-white text-xs font-semibold"
          >
            {site.label}
          </text>
          <line
            x1={120}
            y1={35}
            x2={220}
            y2={35}
            stroke={site.color}
            strokeWidth={3}
            strokeDasharray="6 6"
          />
        </g>
      ))}

      <g className="fill-slate-100 text-[9px] font-semibold">
        <text x={200} y={70}>
          Trunk 802.1Q (LACP)
        </text>
        <text x={200} y={183}>
          Fibre OM3
        </text>
        <text x={360} y={70}>
          VLAN Serveurs + DMZ
        </text>
        <text x={360} y={183}>
          SSID Invités → VLAN 99
        </text>
      </g>
    </svg>
  );
}

export function NetworkDiagram({ title, description, variant }: DiagramProps) {
  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
      <header>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm text-slate-300">{description}</p>
      </header>
      <div className="overflow-hidden">
        {variant === "segmentation" && <SegmentationDiagram />}
        {variant === "router" && <RouterDiagram />}
        {variant === "campus" && <CampusDiagram />}
      </div>
    </article>
  );
}

