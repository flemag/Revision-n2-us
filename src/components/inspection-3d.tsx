import { Card } from "@/components/content";

function SceneHeading({ eyebrow, title, tag }: { eyebrow: string; title: string; tag: string }) {
  return (
    <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
      <div>
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">{eyebrow}</p>
        <h4 className="m-0 text-base font-semibold text-ink">{title}</h4>
      </div>
      <span className="rounded-full border border-ot/30 bg-ot/10 px-2.5 py-1 text-[10px] font-semibold text-ot">{tag}</span>
    </div>
  );
}

export function AngleRefraction3D() {
  return (
    <Card className="my-5 overflow-hidden p-3 sm:p-5">
      <SceneHeading eyebrow="Propagation dans la pièce" title="Réfraction et conversion de mode" tag="OL + OT" />
      <svg viewBox="0 0 560 290" className="h-auto w-full" role="img" aria-label="Vue en perspective de la réfraction d'une onde dans une plaque d'acier : un sabot envoie une onde incidente, qui se divise en ondes longitudinales et transversales réfractées.">
        <defs>
          <linearGradient id="ref3d-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--paper-card)"/><stop offset="1" stopColor="var(--line)"/></linearGradient>
          <marker id="ref3d-ol" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="var(--ol)"/></marker>
          <marker id="ref3d-ot" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="var(--ot)"/></marker>
        </defs>
        <polygon points="65,135 350,65 505,130 220,204" fill="url(#ref3d-top)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <polygon points="220,204 505,130 505,202 220,276" fill="var(--line)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <polygon points="65,135 220,204 220,276 65,207" fill="var(--line-strong)" opacity=".55" stroke="var(--line-strong)"/>
        <path d="M160 112 L210 98 L254 117 L204 132 Z" fill="var(--ink)" stroke="var(--ink)"/>
        <path d="M160 112 L204 132 L204 153 L160 133 Z" fill="var(--ink-muted)"/>
        <path d="M204 132 L254 117 L254 138 L204 153 Z" fill="var(--ink)"/>
        <path d="M205 153 L240 165" stroke="var(--ot)" strokeWidth="4" strokeLinecap="round"/>
        <path d="M240 165 L300 220" stroke="var(--ink-muted)" strokeWidth="2" strokeDasharray="4 4"/>
        <path d="M240 165 L355 232" stroke="var(--ol)" strokeWidth="3" markerEnd="url(#ref3d-ol)"/>
        <path d="M240 165 L318 247" stroke="var(--ot)" strokeWidth="3" markerEnd="url(#ref3d-ot)"/>
        <path d="M240 165 L240 255" stroke="var(--line-strong)" strokeWidth="1.2" strokeDasharray="4 4"/>
        <circle cx="240" cy="165" r="4" fill="var(--ink)"/>
        <text x="115" y="82" fontSize="11" fill="var(--ink)" fontWeight="700">Sabot plexiglas</text>
        <path d="M176 86 L194 113" stroke="var(--ink-muted)"/>
        <text x="350" y="224" fontSize="12" fill="var(--ol)" fontWeight="700">OL</text>
        <text x="305" y="265" fontSize="12" fill="var(--ot)" fontWeight="700">OT</text>
        <text x="265" y="151" fontSize="10" fill="var(--ink-muted)">Interface</text>
        <text x="65" y="236" fontSize="11" fill="var(--ink-muted)">Acier</text>
        <text x="280" y="286" fontSize="9.5" textAnchor="middle" fill="var(--ink-muted)">Schéma de principe : angles mesurés depuis la normale, proportions non à l'échelle.</text>
      </svg>
      <div className="grid gap-2 sm:grid-cols-2">
        <p className="m-0 rounded-lg border border-line p-3 text-xs leading-relaxed text-ink-muted"><strong className="text-ol">OL réfractée :</strong> dans l'acier, sa vitesse est supérieure à celle de l'OT ; à incidence identique, son angle réfracté est donc plus grand.</p>
        <p className="m-0 rounded-lg border border-line p-3 text-xs leading-relaxed text-ink-muted"><strong className="text-ot">OT réfractée :</strong> elle est généralement privilégiée pour le contrôle angulaire des soudures. Les deux modes peuvent coexister selon l'incidence.</p>
      </div>
    </Card>
  );
}

export function BeamVolume3D() {
  return (
    <Card className="my-5 overflow-hidden p-3 sm:p-5">
      <SceneHeading eyebrow="Champ acoustique" title="Volume du faisceau sous le traducteur" tag="Fresnel → Fraunhofer" />
      <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label="Faisceau ultrasonore en volume dans une plaque : champ proche, zone de resserrement et divergence dans le champ lointain.">
        <defs>
          <linearGradient id="beam3d-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--ol)" stopOpacity=".25"/><stop offset="1" stopColor="var(--ot)" stopOpacity=".08"/></linearGradient>
        </defs>
        <polygon points="55,100 360,35 510,95 205,165" fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="1.4"/>
        <polygon points="205,165 510,95 510,235 205,290" fill="var(--line)" stroke="var(--line-strong)" strokeWidth="1.4"/>
        <polygon points="55,100 205,165 205,290 55,225" fill="var(--line-strong)" opacity=".35" stroke="var(--line-strong)"/>
        <polygon points="230,82 285,70 311,81 256,94" fill="var(--ink)"/>
        <path d="M230 82 L256 94 L256 109 L230 98 Z M256 94 L311 81 L311 96 L256 109 Z" fill="var(--ink-muted)"/>
        <path d="M230 98 L247 165 L267 198 L170 270 L390 219 L276 198 L294 165 L311 96 Z" fill="url(#beam3d-fill)" stroke="var(--ol)" strokeWidth="1.5"/>
        <path d="M256 108 L256 194" stroke="var(--ol)" strokeWidth="2.5" strokeDasharray="5 4"/>
        <ellipse cx="271" cy="198" rx="33" ry="15" transform="rotate(-13 271 198)" fill="var(--ot)" opacity=".25" stroke="var(--ot)" strokeWidth="1.5"/>
        <path d="M170 270 L256 194 L390 219" fill="none" stroke="var(--ol)" strokeWidth="1.2" strokeDasharray="4 4"/>
        <text x="320" y="133" fontSize="11" fill="var(--ol)" fontWeight="700">Champ proche</text>
        <text x="320" y="147" fontSize="10" fill="var(--ink-muted)">interférences</text>
        <text x="317" y="193" fontSize="11" fill="var(--ot)" fontWeight="700">Zone focale / N₀</text>
        <text x="405" y="250" fontSize="11" fill="var(--crit)" fontWeight="700">Champ lointain</text>
        <text x="405" y="264" fontSize="10" fill="var(--ink-muted)">divergence</text>
        <text x="72" y="83" fontSize="10" fill="var(--ink-muted)">Surface de la pièce</text>
        <text x="280" y="294" fontSize="9.5" textAnchor="middle" fill="var(--ink-muted)">Représentation volumique simplifiée : N₀ dépend de D et de λ, le faisceau réel n'a pas de bord net.</text>
      </svg>
    </Card>
  );
}

export function AngleSkip3D() {
  return (
    <Card className="my-5 overflow-hidden p-3 sm:p-5">
      <SceneHeading eyebrow="Contrôle angulaire" title="Trajet en zigzag dans l'épaisseur" tag="½ skip · skip complet" />
      <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label="Plaque en perspective avec palpeur d'angle et faisceau transversal qui rebondit sur les faces opposées pour former un demi-skip puis un skip complet.">
        <polygon points="45,85 360,20 515,82 200,150" fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <polygon points="200,150 515,82 515,208 200,278" fill="var(--line)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <polygon points="45,85 200,150 200,278 45,213" fill="var(--line-strong)" opacity=".35" stroke="var(--line-strong)"/>
        <path d="M82 65 L127 55 L153 66 L108 77 Z" fill="var(--ink)"/>
        <path d="M82 65 L108 77 L108 99 L82 87 Z" fill="var(--ink-muted)"/>
        <path d="M108 77 L153 66 L153 88 L108 99 Z" fill="var(--ink)"/>
        <path d="M118 98 L228 250 L338 100 L448 250" fill="none" stroke="var(--ot)" strokeWidth="3.2" strokeLinejoin="round"/>
        <circle cx="228" cy="250" r="5" fill="var(--crit)"/>
        <circle cx="338" cy="100" r="5" fill="var(--ol)"/>
        <path d="M228 250 L228 270 M338 100 L338 78" stroke="var(--line-strong)" strokeDasharray="3 3"/>
        <text x="168" y="205" fontSize="12" fill="var(--ot)" fontWeight="700">½ skip</text>
        <text x="352" y="164" fontSize="12" fill="var(--ol)" fontWeight="700">Skip complet</text>
        <text x="58" y="46" fontSize="11" fill="var(--ink)" fontWeight="700">Palpeur d'angle</text>
        <text x="410" y="65" fontSize="10" fill="var(--ink-muted)">Face de sondage</text>
        <text x="385" y="236" fontSize="10" fill="var(--ink-muted)">Face opposée</text>
        <text x="280" y="294" fontSize="9.5" textAnchor="middle" fill="var(--ink-muted)">Le trajet est dessiné dans un plan de coupe ; la perspective matérialise le volume de la plaque.</text>
      </svg>
      <p className="mb-0 text-xs leading-relaxed text-ink-muted">Le demi-skip correspond au premier rebond sur la face opposée. Le skip complet ramène le faisceau vers la face de sondage. Pour localiser une indication, on relie parcours sonore, angle réfracté et profondeur.</p>
    </Card>
  );
}

export function V1Calibration3D() {
  return (
    <Card className="my-5 overflow-hidden p-3 sm:p-5">
      <SceneHeading eyebrow="Étalonnage" title="Bloc étalon n° 1 — repères de la cale V1" tag="ISO 2400" />
      <svg viewBox="0 0 560 270" className="h-auto w-full" role="img" aria-label="Bloc étalon V1 en perspective avec repères A pour résolution, B pour angle et C pour point d'émergence.">
        <polygon points="50,100 360,35 510,95 200,165" fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <polygon points="200,165 510,95 510,185 200,255" fill="var(--line)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <polygon points="50,100 200,165 200,255 50,190" fill="var(--line-strong)" opacity=".35" stroke="var(--line-strong)"/>
        <path d="M95 110 Q120 74 148 96" fill="none" stroke="var(--marge)" strokeWidth="5" strokeLinecap="round"/>
        <path d="M248 119 L258 117 L258 153 L248 155 Z" fill="var(--crit)"/>
        <circle cx="404" cy="116" r="17" fill="none" stroke="var(--ol)" strokeWidth="2.5"/>
        <path d="M388 116 H420 M404 100 V132" stroke="var(--ol)" strokeWidth="1.4"/>
        <text x="116" y="72" fontSize="14" fontWeight="700" fill="var(--marge)">C</text>
        <text x="255" y="101" fontSize="14" fontWeight="700" fill="var(--crit)">A</text>
        <text x="404" y="153" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ol)">B</text>
        <text x="64" y="215" fontSize="10" fill="var(--ink-muted)">Arc R = 100 mm</text>
        <text x="235" y="228" fontSize="10" fill="var(--ink-muted)">Plots / encoches</text>
        <text x="382" y="190" fontSize="10" fill="var(--ink-muted)">Repère d'angle</text>
        <text x="280" y="267" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">Schéma pédagogique non coté : consulter le plan normatif pour les dimensions exactes du bloc.</text>
      </svg>
      <div className="grid gap-2 sm:grid-cols-3">
        <p className="m-0 rounded-lg border border-line p-2 text-xs text-ink-muted"><strong className="text-crit">A</strong> — résolution du palpeur droit.</p>
        <p className="m-0 rounded-lg border border-line p-2 text-xs text-ink-muted"><strong className="text-ol">B</strong> — vérification de l'angle réfracté.</p>
        <p className="m-0 rounded-lg border border-line p-2 text-xs text-ink-muted"><strong className="text-marge">C</strong> — point d'émergence via l'arc.</p>
      </div>
    </Card>
  );
}

export function WeldInspection3D() {
  return (
    <Card className="my-5 overflow-hidden p-3 sm:p-5">
      <SceneHeading eyebrow="Application métier" title="Contrôle d'une soudure au palpeur d'angle" tag="45° · 60° · 70°" />
      <svg viewBox="0 0 560 310" className="h-auto w-full" role="img" aria-label="Assemblage soudé en perspective avec chanfrein, cordon de soudure, palpeur d'angle et faisceau transversal dirigé vers un manque de fusion.">
        <polygon points="45,130 330,65 510,135 225,202" fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <polygon points="225,202 510,135 510,225 225,292" fill="var(--line)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <polygon points="45,130 225,202 225,292 45,220" fill="var(--line-strong)" opacity=".35" stroke="var(--line-strong)"/>
        <path d="M45 130 L185 163 L225 202 L265 153 L330 65" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4"/>
        <path d="M180 162 L225 202 L270 152" fill="none" stroke="var(--marge)" strokeWidth="13" strokeLinejoin="round" opacity=".8"/>
        <path d="M180 162 L225 202 L270 152" fill="none" stroke="var(--paper-card)" strokeWidth="1.2" strokeDasharray="3 3"/>
        <path d="M90 105 L130 96 L154 107 L114 116 Z" fill="var(--ink)"/>
        <path d="M90 105 L114 116 L114 136 L90 125 Z" fill="var(--ink-muted)"/>
        <path d="M114 116 L154 107 L154 127 L114 136 Z" fill="var(--ink)"/>
        <path d="M130 136 L215 220" stroke="var(--ot)" strokeWidth="3" strokeDasharray="5 3"/>
        <path d="M215 220 L270 162" stroke="var(--ot)" strokeWidth="3"/>
        <path d="M215 220 L249 189" stroke="var(--crit)" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="249" cy="189" r="5" fill="var(--crit)"/>
        <text x="72" y="78" fontSize="11" fill="var(--ink)" fontWeight="700">Palpeur d'angle</text>
        <text x="285" y="155" fontSize="11" fill="var(--marge)" fontWeight="700">Cordon</text>
        <text x="315" y="190" fontSize="11" fill="var(--crit)" fontWeight="700">Manque de fusion</text>
        <path d="M310 184 L257 190" stroke="var(--crit)"/>
        <text x="350" y="250" fontSize="10" fill="var(--ink-muted)">Pièce / métal de base</text>
        <text x="280" y="306" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">Faisceau schématique : plusieurs angles et faces de balayage sont nécessaires pour couvrir le volume.</text>
      </svg>
      <p className="mb-0 text-xs leading-relaxed text-ink-muted">Un défaut plan (fissure ou manque de fusion) renvoie mieux l'énergie lorsque le faisceau arrive avec une orientation favorable. Le contrôle croisé depuis les deux côtés et avec plusieurs angles limite les zones non détectées.</p>
    </Card>
  );
}

export function ForgingDefects3D() {
  return (
    <Card className="my-5 overflow-hidden p-3 sm:p-5">
      <SceneHeading eyebrow="Produits forgés" title="Défauts typiques dans une pièce forgée" tag="Volume métallique" />
      <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label="Pièce forgée cylindrique en perspective montrant une retassure axiale, une tapure de surface et des flocons internes dispersés.">
        <ellipse cx="125" cy="112" rx="62" ry="52" fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <path d="M125 60 L445 35 A62 52 0 0 1 445 139 L125 164 A62 52 0 0 0 125 60" fill="var(--line)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <ellipse cx="445" cy="87" rx="62" ry="52" fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="1.5"/>
        <path d="M125 112 L445 87" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="4 4"/>
        <path d="M125 107 L445 82" stroke="var(--crit)" strokeWidth="7" strokeLinecap="round" opacity=".8"/>
        <path d="M310 45 L335 36 L347 46" fill="none" stroke="var(--marge)" strokeWidth="4" strokeLinecap="round"/>
        <g fill="var(--ot)" stroke="var(--ot)" strokeWidth="1.5">
          <path d="M260 83 l10 -5 l7 6 l-9 5 Z"/><path d="M360 104 l9 -5 l6 6 l-9 5 Z"/><path d="M395 65 l8 -4 l6 5 l-8 5 Z"/><path d="M300 123 l9 -5 l6 6 l-8 5 Z"/>
        </g>
        <text x="230" y="185" fontSize="11" fill="var(--crit)" fontWeight="700">Retassure axiale</text>
        <path d="M300 177 L300 91" stroke="var(--crit)"/>
        <text x="356" y="25" fontSize="11" fill="var(--marge)" fontWeight="700">Tapure</text>
        <path d="M380 29 L340 43" stroke="var(--marge)"/>
        <text x="365" y="155" fontSize="11" fill="var(--ot)" fontWeight="700">Flocons</text>
        <path d="M385 148 L370 112" stroke="var(--ot)"/>
        <text x="280" y="230" textAnchor="middle" fontSize="10" fill="var(--ink-muted)">Coupe longitudinale conceptuelle dans un produit forgé</text>
        <text x="280" y="250" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">L'orientation réelle dépend du fibrage, du procédé et de l'histoire métallurgique.</text>
      </svg>
      <div className="grid gap-2 sm:grid-cols-3">
        <p className="m-0 rounded-lg border border-line p-2 text-xs text-ink-muted"><strong className="text-crit">Retassure</strong> — réflecteur important, souvent axial.</p>
        <p className="m-0 rounded-lg border border-line p-2 text-xs text-ink-muted"><strong className="text-marge">Tapure</strong> — fissure liée notamment au refroidissement / traitement.</p>
        <p className="m-0 rounded-lg border border-line p-2 text-xs text-ink-muted"><strong className="text-ot">Flocons</strong> — petites décohésions internes multiples.</p>
      </div>
    </Card>
  );
}
