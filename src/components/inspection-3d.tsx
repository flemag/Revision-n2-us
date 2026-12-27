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
      <SceneHeading eyebrow="Étalonnage" title="Bloc étalon n° 1 — cale V1" tag="ISO 2400" />
      <svg viewBox="0 0 640 340" className="hidden h-auto w-full sm:block" role="img" aria-label="Représentation schématique de la cale V1 : grande face de 300 par 100 millimètres visible, tranche de 25 millimètres, extrémité courbe R100, trou de référence Ø50, petit trou Ø1,5 et graduations.">
        <defs>
          <linearGradient id="v1-face" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="var(--paper-card)" />
            <stop offset="1" stopColor="var(--line)" />
          </linearGradient>
          <marker id="v1-dimension" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
            <path d="M0 0 L7 3.5 L0 7" fill="var(--ink-muted)" />
          </marker>
        </defs>
        <text x="30" y="28" fontSize="10" fontWeight="700" letterSpacing="1.1" fill="var(--ink-muted)">GRANDE FACE VISIBLE · TRANCHE FINE</text>

        <path d="M111 108 L425 80 L425 202 L150 231 C112 235 83 214 74 189 C66 163 80 132 111 108 Z" fill="url(#v1-face)" stroke="var(--line-strong)" strokeWidth="1.5" />
        <path d="M111 108 L425 80 L448 93 L134 122 Z" fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="1.5" />
        <path d="M425 80 L448 93 L448 215 L425 202 Z" fill="var(--line-strong)" stroke="var(--line-strong)" strokeWidth="1.5" />
        <path d="M111 108 C80 132 66 163 74 189 C83 214 112 235 150 231" fill="none" stroke="var(--marge)" strokeWidth="3" />
        <path d="M342 139 A27 27 0 1 1 396 139 A27 27 0 1 1 342 139 Z" fill="var(--ink-muted)" opacity=".55" stroke="var(--paper-card)" strokeWidth="3" />
        <circle cx="369" cy="139" r="20" fill="none" stroke="var(--line-strong)" strokeWidth="1.2" />
        <circle cx="313" cy="194" r="2.5" fill="var(--ink)" />
        <g stroke="var(--ink-muted)" strokeWidth="1.5">
          <path d="M204 224v-12 M218 223v-8 M232 222v-12 M246 221v-8 M260 220v-12 M274 219v-8 M288 218v-12 M302 217v-8 M316 216v-12 M330 215v-8" />
        </g>
        <path d="M398 128 L379 136" stroke="var(--ol)" strokeWidth="1.2" />
        <circle cx="405" cy="125" r="8" fill="var(--ol)" />
        <text x="405" y="129" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--paper-card)">B</text>
        <circle cx="252" cy="218" r="8" fill="var(--crit)" />
        <text x="252" y="222" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--paper-card)">A</text>
        <circle cx="79" cy="175" r="8" fill="var(--marge)" />
        <text x="79" y="179" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--paper-card)">C</text>

        <line x1="111" y1="57" x2="425" y2="29" stroke="var(--ink-muted)" strokeWidth="1" markerStart="url(#v1-dimension)" markerEnd="url(#v1-dimension)" />
        <line x1="111" y1="62" x2="111" y2="104" stroke="var(--ink-muted)" />
        <line x1="425" y1="34" x2="425" y2="76" stroke="var(--ink-muted)" />
        <rect x="242" y="31" width="55" height="19" rx="8" fill="var(--paper-card)" />
        <text x="269" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">300 mm</text>
        <line x1="465" y1="83" x2="465" y2="201" stroke="var(--ink-muted)" markerStart="url(#v1-dimension)" markerEnd="url(#v1-dimension)" />
        <line x1="431" y1="83" x2="461" y2="83" stroke="var(--ink-muted)" />
        <line x1="431" y1="201" x2="461" y2="201" stroke="var(--ink-muted)" />
        <text x="475" y="146" fontSize="10" fontWeight="700" fill="var(--ink)">100 mm</text>
        <line x1="427" y1="78" x2="448" y2="90" stroke="var(--ink-muted)" markerStart="url(#v1-dimension)" markerEnd="url(#v1-dimension)" />
        <text x="463" y="77" fontSize="9.5" fontWeight="700" fill="var(--ink)">25 mm</text>
        <text x="369" y="177" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ink)">Ø 50 mm</text>
        <text x="282" y="246" fontSize="9" fill="var(--ink-muted)">Graduations · petit trou Ø 1,5 mm</text>
        <path d="M311 242 L313 198" stroke="var(--ink-muted)" strokeWidth="1" />

        <line x1="30" y1="263" x2="610" y2="263" stroke="var(--line-strong)" />
        <text x="32" y="284" fontSize="10" fontWeight="700" letterSpacing="1" fill="var(--ink-muted)">REPÈRES DE CONTRÔLE</text>
        <g transform="translate(40 297)">
          <circle cx="9" cy="8" r="8" fill="var(--crit)" />
          <text x="9" y="11" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--paper-card)">A</text>
          <text x="23" y="11" fontSize="10" fill="var(--ink)">Résolution</text>
          <circle cx="170" cy="8" r="8" fill="var(--ol)" />
          <text x="170" y="11" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--paper-card)">B</text>
          <text x="184" y="11" fontSize="10" fill="var(--ink)">Contrôle d'angle</text>
          <circle cx="364" cy="8" r="8" fill="var(--marge)" />
          <text x="364" y="11" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--paper-card)">C</text>
          <text x="378" y="11" fontSize="10" fill="var(--ink)">Point d'émergence</text>
        </g>
        <text x="320" y="332" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">Représentation indicative ; détails, cotes et implantation à vérifier sur le plan applicable.</text>
      </svg>
      <svg viewBox="0 0 360 200" className="h-auto w-full sm:hidden" role="img" aria-label="Schéma compact de la cale V1 : grande face avec le trou Ø50 et les graduations visibles, extrémité courbe R100, tranche de 25 millimètres et petit trou Ø1,5.">
        <defs>
          <linearGradient id="v1-mobile-face" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="var(--paper-card)" />
            <stop offset="1" stopColor="var(--line)" />
          </linearGradient>
          <marker id="v1-mobile-dim" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse">
            <path d="M0 0 L6 3 L0 6" fill="var(--ink-muted)" />
          </marker>
        </defs>
        <text x="15" y="19" fontSize="10" fontWeight="700" letterSpacing=".8" fill="var(--ink-muted)">GRANDE FACE · V1</text>
        <path d="M58 67 L298 48 L298 132 L83 151 C55 153 34 137 29 116 C24 95 38 75 58 67 Z" fill="url(#v1-mobile-face)" stroke="var(--line-strong)" strokeWidth="1.3" />
        <path d="M58 67 L298 48 L313 57 L73 78 Z" fill="var(--paper-card)" stroke="var(--line-strong)" strokeWidth="1.3" />
        <path d="M298 48 L313 57 L313 141 L298 132 Z" fill="var(--line-strong)" stroke="var(--line-strong)" />
        <path d="M58 67 C38 75 24 95 29 116 C34 137 55 153 83 151" fill="none" stroke="var(--marge)" strokeWidth="2.5" />
        <circle cx="251" cy="92" r="19" fill="var(--ink-muted)" opacity=".58" stroke="var(--paper-card)" strokeWidth="2.5" />
        <circle cx="251" cy="92" r="13" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
        <circle cx="214" cy="131" r="2" fill="var(--ink)" />
        <g stroke="var(--ink-muted)" strokeWidth="1.2">
          <path d="M156 144v-9 M168 143v-6 M180 142v-9 M192 141v-6 M204 140v-9 M216 139v-6" />
        </g>
        <path d="M270 85 L259 90" stroke="var(--ol)" strokeWidth="1" />
        <circle cx="276" cy="82" r="7" fill="var(--ol)" />
        <text x="276" y="85" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--paper-card)">B</text>
        <circle cx="186" cy="141" r="7" fill="var(--crit)" />
        <text x="186" y="144" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--paper-card)">A</text>
        <circle cx="35" cy="101" r="7" fill="var(--marge)" />
        <text x="35" y="104" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--paper-card)">C</text>

        <line x1="58" y1="42" x2="298" y2="24" stroke="var(--ink-muted)" markerStart="url(#v1-mobile-dim)" markerEnd="url(#v1-mobile-dim)" />
        <line x1="58" y1="47" x2="58" y2="63" stroke="var(--ink-muted)" />
        <line x1="298" y1="29" x2="298" y2="45" stroke="var(--ink-muted)" />
        <rect x="153" y="27" width="45" height="16" rx="7" fill="var(--paper-card)" />
        <text x="175.5" y="38.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ink)">300 mm</text>
        <line x1="328" y1="50" x2="328" y2="131" stroke="var(--ink-muted)" markerStart="url(#v1-mobile-dim)" markerEnd="url(#v1-mobile-dim)" />
        <text x="331" y="96" fontSize="8" fontWeight="700" fill="var(--ink)">100</text>
        <line x1="300" y1="47" x2="313" y2="55" stroke="var(--ink-muted)" markerStart="url(#v1-mobile-dim)" markerEnd="url(#v1-mobile-dim)" />
        <text x="320" y="47" fontSize="8" fontWeight="700" fill="var(--ink)">25</text>
        <text x="180" y="173" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">Arc R100 · trous Ø1,5 et Ø50 mm</text>
        <text x="180" y="190" textAnchor="middle" fontSize="8.5" fill="var(--ink-muted)">Forme indicative ; suivre le plan applicable.</text>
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
