import { Diagram } from "@/components/content";

function PropagationArrow({ markerId }: { markerId: string }) {
  return (
    <g>
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--ink-muted)" />
        </marker>
      </defs>
      <line x1="24" y1="25" x2="326" y2="25" stroke="var(--ink-muted)" strokeWidth="1.6" markerEnd={`url(#${markerId})`} />
      <text x="175" y="16" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">DIRECTION DE PROPAGATION</text>
    </g>
  );
}

function LongitudinalSketch() {
  const positions = [28, 38, 48, 58, 68, 96, 116, 136, 156, 166, 176, 186, 196, 224, 244, 264, 284, 294, 304, 314, 342];
  return (
    <svg viewBox="0 0 360 190" role="img" aria-label="Onde longitudinale : les particules se déplacent d'avant en arrière parallèlement à la propagation. Les zones de compression alternent avec les zones de raréfaction." className="h-auto w-full">
      <PropagationArrow markerId="wave-propagation-ol" />
      <line x1="18" y1="104" x2="342" y2="104" stroke="var(--line-strong)" strokeWidth="1.2" strokeDasharray="4 4" />
      {positions.map((x, i) => (
        <circle key={i} cx={x} cy="104" r="4.3" fill="var(--ol)" opacity="0.9" />
      ))}
      {[53, 171, 289].map((x) => (
        <g key={x}>
          <line x1={x} y1="53" x2={x} y2="88" stroke="var(--ol)" strokeDasharray="3 3" opacity="0.65" />
          <text x={x} y="45" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ol)">compression</text>
        </g>
      ))}
      {[106, 234].map((x) => (
        <text key={x} x={x} y="135" textAnchor="middle" fontSize="10" fill="var(--ink-muted)">raréfaction</text>
      ))}
      <defs>
        <marker id="wave-long-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--crit)" />
        </marker>
      </defs>
      <line x1="145" y1="157" x2="195" y2="157" stroke="var(--crit)" strokeWidth="2" markerStart="url(#wave-long-arrow)" markerEnd="url(#wave-long-arrow)" />
      <text x="170" y="176" textAnchor="middle" fontSize="10" fill="var(--crit)">oscillation des particules ↔</text>
    </svg>
  );
}

function TransverseSketch() {
  const points = Array.from({ length: 17 }, (_, i) => {
    const x = 24 + i * 19.5;
    const y = 104 - Math.sin((i / 16) * Math.PI * 4) * 34;
    return { x, y };
  });
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  return (
    <svg viewBox="0 0 360 190" role="img" aria-label="Onde transversale : les particules oscillent perpendiculairement à la direction de propagation. La courbe représente leur position à un instant donné." className="h-auto w-full">
      <PropagationArrow markerId="wave-propagation-ot" />
      <line x1="18" y1="104" x2="342" y2="104" stroke="var(--line-strong)" strokeWidth="1.2" strokeDasharray="4 4" />
      <path d={path} fill="none" stroke="var(--ot)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={i}>
          <line x1={p.x} y1="104" x2={p.x} y2={p.y} stroke="var(--ot)" strokeWidth="1" opacity="0.35" strokeDasharray="2 3" />
          <circle cx={p.x} cy={p.y} r="3.5" fill="var(--ot)" />
        </g>
      ))}
      <defs>
        <marker id="wave-trans-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--crit)" />
        </marker>
      </defs>
      <line x1="82" y1="66" x2="82" y2="140" stroke="var(--crit)" strokeWidth="2" markerStart="url(#wave-trans-arrow)" markerEnd="url(#wave-trans-arrow)" />
      <text x="94" y="145" fontSize="10" fill="var(--crit)">oscillation ↕</text>
      <text x="180" y="176" textAnchor="middle" fontSize="10" fill="var(--ink-muted)">Courbe = positions à un instant donné</text>
    </svg>
  );
}

function RayleighSketch() {
  return (
    <svg viewBox="0 0 360 190" role="img" aria-label="Onde de Rayleigh : les particules décrivent des trajectoires elliptiques près de la surface ; le mouvement diminue rapidement avec la profondeur." className="h-auto w-full">
      <PropagationArrow markerId="wave-propagation-rayleigh" />
      <line x1="18" y1="75" x2="342" y2="75" stroke="var(--ink)" strokeWidth="2" />
      <text x="22" y="66" fontSize="10" fill="var(--ink-muted)">SURFACE DE LA PIÈCE</text>
      <g fill="none" stroke="var(--marge)" strokeWidth="1.8">
        <ellipse cx="92" cy="82" rx="22" ry="12" />
        <ellipse cx="174" cy="82" rx="22" ry="12" />
        <ellipse cx="256" cy="82" rx="22" ry="12" />
      </g>
      <g fill="var(--marge)">
        <circle cx="92" cy="82" r="4" />
        <circle cx="174" cy="82" r="4" />
        <circle cx="256" cy="82" r="4" />
      </g>
      <g fill="none" stroke="var(--marge)" strokeWidth="1.2" opacity="0.48" strokeDasharray="3 3">
        <ellipse cx="92" cy="119" rx="15" ry="7" />
        <ellipse cx="174" cy="119" rx="15" ry="7" />
        <ellipse cx="256" cy="119" rx="15" ry="7" />
      </g>
      <g fill="var(--marge)" opacity="0.55">
        <circle cx="92" cy="119" r="3" />
        <circle cx="174" cy="119" r="3" />
        <circle cx="256" cy="119" r="3" />
      </g>
      <path d="M22 145 H338" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 4" />
      <text x="180" y="162" textAnchor="middle" fontSize="10" fill="var(--ink-muted)">Amplitude décroissante avec la profondeur</text>
      <text x="180" y="179" textAnchor="middle" fontSize="10" fill="var(--marge)">Trajectoires elliptiques dans un plan vertical</text>
    </svg>
  );
}

export function WaveMotionComparison() {
  const items = [
    {
      title: "OL · longitudinale",
      subtitle: "Compression / dilatation",
      color: "var(--ol)",
      description: "Les particules vibrent dans le même axe que l'onde avance.",
      note: "Déplacement parallèle à la propagation.",
      Sketch: LongitudinalSketch,
    },
    {
      title: "OT · transversale",
      subtitle: "Cisaillement",
      color: "var(--ot)",
      description: "Les particules vibrent de part et d'autre de leur position d'équilibre.",
      note: "Déplacement perpendiculaire à la propagation.",
      Sketch: TransverseSketch,
    },
    {
      title: "Rayleigh · surface",
      subtitle: "Onde de surface",
      color: "var(--marge)",
      description: "Les particules proches de la surface suivent des orbites elliptiques.",
      note: "Le mouvement s'atténue rapidement en profondeur.",
      Sketch: RayleighSketch,
    },
  ];

  return (
    <section aria-label="Comparaison visuelle des mouvements des ondes" className="my-6">
      <div className="mb-3">
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">À observer</p>
        <p className="m-0 text-sm text-ink-muted">
          La flèche grise indique le sens de propagation. Les traits colorés indiquent le mouvement des particules : ce ne sont pas les mêmes directions.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {items.map(({ title, subtitle, color, description, note, Sketch }) => (
          <figure key={title} className="min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-line bg-paper-card p-3 sm:p-4">
            <figcaption className="mb-2">
              <p className="mb-0 text-sm font-semibold text-ink" style={{ color }}>{title}</p>
              <p className="mb-0 text-xs text-ink-muted">{subtitle}</p>
            </figcaption>
            <Sketch />
            <div className="mt-2 border-t border-line pt-3">
              <p className="mb-1 text-sm leading-relaxed text-ink">{description}</p>
              <p className="mb-0 text-xs font-medium leading-relaxed text-ink-muted">{note}</p>
            </div>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">
        Schémas de principe, non à l'échelle. Pour les OL et OT, les points représentent les particules du matériau à un instant donné ; ils oscillent autour de leur position d'équilibre, sans être transportés avec l'onde.
      </p>
    </section>
  );
}
