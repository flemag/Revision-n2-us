import { Card } from "@/components/content";

export function PlateControl3D() {
  return (
    <section className="my-6" aria-label="Contrôle ultrasonore d'une plaque en représentation pseudo-3D">
      <Card className="overflow-hidden p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Mise en situation</p>
            <h4 className="m-0 text-base font-semibold text-ink">Contrôle d'une plaque au palpeur droit</h4>
          </div>
          <span className="rounded-full border border-ol/30 bg-ol/10 px-2.5 py-1 text-xs font-semibold text-ol">OL · incidence normale</span>
        </div>

        <svg viewBox="0 0 560 310" role="img" aria-labelledby="plate-3d-title plate-3d-desc" className="h-auto w-full">
          <title id="plate-3d-title">Palpeur droit contrôlant une plaque en pseudo-3D</title>
          <desc id="plate-3d-desc">Une plaque métallique est représentée en perspective. Un palpeur posé sur la face supérieure envoie une onde longitudinale dans l'épaisseur. Une partie de l'énergie est réfléchie par une discontinuité interne, le reste atteint la paroi de fond et revient vers le palpeur.</desc>
          <defs>
            <linearGradient id="plate-top-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--paper-card)" />
              <stop offset="100%" stopColor="var(--line)" />
            </linearGradient>
            <linearGradient id="plate-side-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--line)" />
              <stop offset="100%" stopColor="var(--line-strong)" />
            </linearGradient>
            <marker id="plate-wave-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" fill="var(--ol)" />
            </marker>
            <marker id="plate-echo-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" fill="var(--ot)" />
            </marker>
          </defs>

          {/* Plaque : face supérieure et deux chants visibles */}
          <polygon points="58,112 337,48 500,126 220,194" fill="url(#plate-top-gradient)" stroke="var(--line-strong)" strokeWidth="1.5" />
          <polygon points="220,194 500,126 500,190 220,258" fill="url(#plate-side-gradient)" stroke="var(--line-strong)" strokeWidth="1.5" />
          <polygon points="58,112 220,194 220,258 58,176" fill="var(--line)" stroke="var(--line-strong)" strokeWidth="1.5" />
          <path d="M58 112 L337 48 L500 126" fill="none" stroke="var(--ink-muted)" strokeWidth="1" opacity=".45" />

          {/* Trame discrète pour matérialiser la surface */}
          <path d="M112 125 L390 61 M165 151 L445 87 M275 183 L438 145" stroke="var(--line-strong)" strokeWidth="1" opacity=".35" />
          <text x="390" y="215" fill="var(--ink-muted)" fontSize="11" fontWeight="600">CHANT DE LA PLAQUE</text>
          <path d="M385 207 L420 177" stroke="var(--ink-muted)" strokeWidth="1" />

          {/* Faisceau dans l'épaisseur : schématique */}
          <polygon points="246,116 274,109 291,206 254,215" fill="var(--ol)" opacity=".16" stroke="var(--ol)" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M260 116 L271 205" stroke="var(--ol)" strokeWidth="3" markerEnd="url(#plate-wave-arrow)" />
          <path d="M279 203 L269 132" stroke="var(--ot)" strokeWidth="2.2" strokeDasharray="5 4" markerEnd="url(#plate-echo-arrow)" />
          <path d="M272 205 L272 242" stroke="var(--ol)" strokeWidth="2" strokeDasharray="3 4" opacity=".8" />
          <text x="300" y="183" fill="var(--ol)" fontSize="11" fontWeight="700">Onde émise</text>
          <text x="300" y="197" fill="var(--ink-muted)" fontSize="10">vers le fond</text>

          {/* Discontinuité plane interne et écho réfléchi */}
          <path d="M235 163 L298 148" stroke="var(--crit)" strokeWidth="6" strokeLinecap="round" />
          <path d="M235 163 L298 148" stroke="var(--paper-card)" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M265 151 Q252 132 265 119" fill="none" stroke="var(--ot)" strokeWidth="2" markerEnd="url(#plate-echo-arrow)" />
          <text x="316" y="145" fill="var(--crit)" fontSize="11" fontWeight="700">Discontinuité</text>
          <text x="316" y="158" fill="var(--ink-muted)" fontSize="10">réflexion partielle</text>
          <path d="M310 153 L294 155" stroke="var(--crit)" strokeWidth="1" />

          {/* Paroi de fond et réflexion */}
          <path d="M220 258 L500 190" stroke="var(--ink)" strokeWidth="2.2" />
          <text x="345" y="246" fill="var(--ink)" fontSize="11" fontWeight="700">Paroi de fond</text>
          <path d="M340 239 L358 224" stroke="var(--ink-muted)" strokeWidth="1" />

          {/* Palpeur, semelle et couplant */}
          <polygon points="226,70 276,58 306,73 256,86" fill="var(--ink)" />
          <polygon points="226,70 256,86 256,111 226,96" fill="var(--ink-muted)" stroke="var(--ink)" strokeWidth="1" />
          <polygon points="256,86 306,73 306,98 256,111" fill="var(--ink)" stroke="var(--ink)" strokeWidth="1" />
          <polygon points="239,105 275,96 289,103 253,112" fill="var(--ot)" opacity=".75" />
          <path d="M255 112 L260 119" stroke="var(--ot)" strokeWidth="2" strokeDasharray="2 2" />
          <text x="115" y="62" fill="var(--ink)" fontSize="11" fontWeight="700">Palpeur droit</text>
          <path d="M187 66 L231 78" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <text x="105" y="82" fill="var(--ot)" fontSize="10">Couplant</text>
          <path d="M166 83 L245 105" stroke="var(--ot)" strokeWidth="1" />

          {/* Cote d'épaisseur */}
          <path d="M520 126 L520 190 M514 126 L526 126 M514 190 L526 190" stroke="var(--ink-muted)" strokeWidth="1.2" />
          <text x="531" y="162" fill="var(--ink-muted)" fontSize="11" fontWeight="600">e</text>
          <text x="280" y="292" textAnchor="middle" fill="var(--ink-muted)" fontSize="10">Vue en perspective simplifiée — faisceau et défauts non à l'échelle</text>
        </svg>

        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-line p-3">
            <p className="mb-1 text-xs font-semibold text-ol">1 · Émission</p>
            <p className="m-0 text-xs leading-relaxed text-ink-muted">Le palpeur transforme l'impulsion électrique en onde OL qui traverse la plaque.</p>
          </div>
          <div className="rounded-lg border border-line p-3">
            <p className="mb-1 text-xs font-semibold text-crit">2 · Défaut</p>
            <p className="m-0 text-xs leading-relaxed text-ink-muted">Une interface orientée favorablement réfléchit une partie de l'énergie : un écho peut apparaître avant l'écho de fond.</p>
          </div>
          <div className="rounded-lg border border-line p-3">
            <p className="mb-1 text-xs font-semibold text-ot">3 · Retour</p>
            <p className="m-0 text-xs leading-relaxed text-ink-muted">L'énergie réfléchie revient au palpeur. Le temps de vol aide à situer le réflecteur en profondeur.</p>
          </div>
        </div>
        <p className="mb-0 mt-3 text-xs leading-relaxed text-ink-muted">
          À retenir : en pulse-écho, on ne « voit » pas directement le défaut. On interprète les échos reçus (A-scan), leur position, leur amplitude et leur évolution lors du déplacement du palpeur. Un défaut mal orienté ou hors du faisceau peut produire un écho faible, voire absent.
        </p>
      </Card>
    </section>
  );
}
