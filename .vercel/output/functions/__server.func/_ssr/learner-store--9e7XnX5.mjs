import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { i as cn } from "./router-BSG__QGt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learner-store--9e7XnX5.js
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 font-sans font-semibold transition-opacity duration-150 disabled:opacity-40 disabled:pointer-events-none select-none", {
	variants: {
		variant: {
			primary: "bg-ink text-paper hover:opacity-90 dark:bg-ol dark:text-[#04211e]",
			ghost: "bg-transparent border border-line-strong text-ink hover:border-ol hover:text-ol",
			outline: "bg-paper-card border border-line-strong text-ink hover:border-ol",
			good: "bg-good-soft text-good border border-good/30"
		},
		size: {
			sm: "h-9 px-3 text-xs rounded-full",
			md: "h-10 px-4 text-sm rounded-full",
			lg: "h-11 px-5 text-sm rounded-full",
			icon: "size-10 rounded-[var(--radius-sm)]"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
/** questionId -> (index du choix incorrect -> erreur identifiée) */
var MISCONCEPTIONS = {
	q1: {
		0: {
			id: "q1-ol-plus-courte",
			label: "Inversion de l'ordre des célérités",
			feedback: "L'OL est le mode le plus rapide : à fréquence égale, λ = C/f est donc la plus grande pour l'OL, pas la plus petite. L'ordre est C_OL > C_OT > C_Rayleigh.",
			reviewSkills: ["ondes.modes"]
		},
		1: {
			id: "q1-ot-plus-courte",
			label: "Oubli de la lenteur de Rayleigh",
			feedback: "L'OT est plus lente que l'OL, mais l'onde de Rayleigh est encore plus lente que l'OT : c'est elle qui a la plus petite longueur d'onde des trois.",
			reviewSkills: ["ondes.surface-guidees", "ondes.modes"]
		},
		3: {
			id: "q1-lambda-independante",
			label: "λ supposée indépendante du mode",
			feedback: "À fréquence égale, λ = C/f dépend de la célérité du mode : les trois modes n'ont pas la même longueur d'onde.",
			reviewSkills: ["ondes.modes", "grandeurs.lambda"]
		}
	},
	q2: {
		0: {
			id: "q2-ot-parallele",
			label: "Confusion OL / OT",
			feedback: "Le déplacement parallèle à la propagation, c'est l'OL (compression). L'OT est une onde de cisaillement : déplacement perpendiculaire à la propagation.",
			reviewSkills: ["ondes.modes"]
		},
		2: {
			id: "q2-ot-elliptique",
			label: "Confusion OT / Rayleigh",
			feedback: "Le mouvement elliptique est celui de l'onde de Rayleigh, et seulement près de la surface. Dans le volume, l'OT déplace les particules perpendiculairement à la propagation.",
			reviewSkills: ["ondes.modes", "ondes.surface-guidees"]
		},
		3: {
			id: "q2-ot-pression",
			label: "OT réduite à une onde de pression",
			feedback: "L'OT est une onde de cisaillement : les particules se déplacent réellement, perpendiculairement à la propagation. Ce n'est pas une simple variation de pression.",
			reviewSkills: ["ondes.modes"]
		}
	},
	q3: {
		0: {
			id: "q3-ot-gros-grains",
			label: "Sensibilité confondue avec pénétration",
			feedback: "L'OT est plus sensible aux petites discontinuités (λ plus courte), mais dans les gros grains cette λ courte diffuse davantage : l'OL passe mieux.",
			reviewSkills: ["ondes.diffusion", "ondes.modes"]
		},
		2: {
			id: "q3-rayleigh-gros-grains",
			label: "Mode de surface utilisé en volume",
			feedback: "L'onde de Rayleigh reste près de la surface (≈ 1 λ) : elle ne traverse pas le volume d'une pièce à gros grains.",
			reviewSkills: ["ondes.surface-guidees", "ondes.diffusion"]
		},
		3: {
			id: "q3-lamb-gros-grains",
			label: "Modes guidés hors contexte",
			feedback: "Les ondes de Lamb sont des modes guidés de plaques/parois : ce n'est pas la réponse pour traverser un matériau massif à gros grains, où l'OL limite le scattering.",
			reviewSkills: ["ondes.diffusion", "ondes.surface-guidees"]
		}
	},
	q4: {
		0: {
			id: "q4-z-egaux-reflexion",
			label: "Réflexion supposée systématique à l'interface",
			feedback: "Quand Z1 = Z2, le coefficient de réflexion est nul : l'interface devient acoustiquement invisible, il n'y a pas d'écho d'interface.",
			reviewSkills: ["grandeurs.impedance"]
		},
		2: {
			id: "q4-z-egaux-phase",
			label: "Inversion de phase supposée systématique",
			feedback: "L'inversion de phase dépend du signe de (Z2 − Z1) : si Z1 = Z2, il n'y a pas de réflexion du tout, donc pas d'inversion.",
			reviewSkills: ["grandeurs.impedance"]
		},
		3: {
			id: "q4-z-egaux-ot",
			label: "Conversion de mode invoquée sans incidence oblique",
			feedback: "La conversion OL ↔ OT suppose une incidence oblique. Ici, Z1 = Z2 donne une transmission totale sans écho d'interface.",
			reviewSkills: ["grandeurs.impedance", "snell.loi"]
		}
	},
	q5: {
		0: {
			id: "q5-amplitude-intensite",
			label: "Confusion amplitude / intensité",
			feedback: "(Z1 − Z2)/(Z1 + Z2) est de la forme d'un coefficient d'amplitude. L'intensité est proportionnelle au carré : Er = (Z1 − Z2)²/(Z1 + Z2)².",
			reviewSkills: ["grandeurs.impedance"]
		},
		2: {
			id: "q5-er-et-inverse",
			label: "Confusion Er / Et",
			feedback: "4 Z1 Z2/(Z1 + Z2)² est le coefficient d'intensité de transmission Et, pas de réflexion. Er et Et se complètent : Er + Et = 1.",
			reviewSkills: ["grandeurs.impedance"]
		},
		3: {
			id: "q5-t-amplitude",
			label: "Coefficient d'amplitude pris pour l'intensité",
			feedback: "2 Z2/(Z1 + Z2) est le coefficient d'amplitude de transmission. Pour l'intensité réfléchie, il faut le carré du rapport d'impédances.",
			reviewSkills: ["grandeurs.impedance"]
		}
	},
	q6: {
		0: {
			id: "q6-db-lineaire-puissance",
			label: "Décibel lu comme une division linéaire",
			feedback: "Le décibel est logarithmique : −6 dB ne divise pas la puissance par 6. En amplitude, −6 dB correspond à un rapport 1/2 (20 log 0,5 ≈ −6).",
			reviewSkills: ["grandeurs.db"]
		},
		2: {
			id: "q6-db-amplitude-6",
			label: "−6 dB confondu avec ÷6",
			feedback: "ΔdB = 20 log(A2/A1) : −6 dB donne A2/A1 = 1/2. Le « 6 » du décibel n'est pas le diviseur de l'amplitude.",
			reviewSkills: ["grandeurs.db"]
		},
		3: {
			id: "q6-db-20",
			label: "Confusion −6 dB / −20 dB",
			feedback: "Diviser l'amplitude par 10 correspond à −20 dB. Pour −6 dB, l'amplitude est divisée par 2.",
			reviewSkills: ["grandeurs.db"]
		}
	},
	q7: {
		0: {
			id: "q7-snell-impedance",
			label: "Loi d'angles confondue avec l'impédance",
			feedback: "sin θ1/V1 = sin θ2/V2 relie angles et célérités : c'est la loi de Snell-Descartes. Le rapport d'impédance fait intervenir Z = ρC, pas des angles.",
			reviewSkills: ["snell.loi"]
		},
		1: {
			id: "q7-snell-fresnel",
			label: "Confusion Snell / zone de Fresnel",
			feedback: "La zone de Fresnel concerne le champ proche du faisceau. La relation sin θ/V est la loi de Snell-Descartes, qui gouverne la réfraction.",
			reviewSkills: ["snell.loi", "champs.fresnel"]
		},
		3: {
			id: "q7-snell-transmission",
			label: "Loi d'angles confondue avec un coefficient",
			feedback: "Un coefficient de transmission est un rapport d'amplitudes ou d'intensités. Ici, la relation entre sinus et célérités est la loi de Snell-Descartes.",
			reviewSkills: ["snell.loi", "grandeurs.impedance"]
		}
	},
	q8: {
		0: {
			id: "q8-ot-acier",
			label: "OT supposée absente des solides",
			feedback: "L'acier est un solide qui supporte le cisaillement : l'OT y existe et y est même le mode de travail des palpeurs d'angle.",
			reviewSkills: ["ondes.modes"]
		},
		1: {
			id: "q8-ot-plexi",
			label: "Plexiglas confondu avec un liquide",
			feedback: "Le plexiglas est un solide : l'OT y existe (célérité OT ≈ 1450 m/s dans le cahier). Ce sont les liquides et les gaz qui ne supportent pas le cisaillement.",
			reviewSkills: ["ondes.modes", "snell.loi"]
		},
		3: {
			id: "q8-ot-frequence",
			label: "Existence de l'OT liée à la fréquence",
			feedback: "L'existence de l'OT dépend du milieu (résistance au cisaillement), pas d'un seuil de fréquence : pas d'OT dans les liquides et les gaz.",
			reviewSkills: ["ondes.modes"]
		}
	},
	q9: {
		0: {
			id: "q9-critique-ot-dabord",
			label: "Ordre des angles critiques inversé",
			feedback: "L'OL est plus rapide que l'OT : elle atteint 90° la première. Le premier angle critique correspond à l'OL réfractée à 90°, le second à l'OT.",
			reviewSkills: ["snell.critiques"]
		},
		2: {
			id: "q9-critique-incidence-nulle",
			label: "Angle critique confondu avec l'incidence normale",
			feedback: "Un angle critique est l'incidence pour laquelle l'onde réfractée rase l'interface (90°), pas une incidence nulle.",
			reviewSkills: ["snell.critiques"]
		},
		3: {
			id: "q9-critique-impedance",
			label: "Angle critique confondu avec le match d'impédance",
			feedback: "L'égalité des impédances supprime l'écho d'interface ; elle ne définit pas un angle critique, qui est une affaire de célérités et de réfraction à 90°.",
			reviewSkills: ["snell.critiques", "grandeurs.impedance"]
		}
	},
	q10: {
		0: {
			id: "q10-angle-sabot",
			label: "Angle marqué confondu avec l'angle du sabot",
			feedback: "L'angle marqué est l'angle de l'OT réfractée dans l'acier. Le coin plexiglas d'un palpeur 45° est taillé à environ 36°, pas à 45°.",
			reviewSkills: ["snell.angle-marque"]
		},
		1: {
			id: "q10-angle-ol",
			label: "Angle marqué attribué à l'OL",
			feedback: "Les sabots 45°, 60°, 70° travaillent au-delà du premier angle critique plexi→acier : il n'y a pas d'OL volumique dans la pièce, l'angle marqué est celui de l'OT.",
			reviewSkills: ["snell.angle-marque", "snell.critiques"]
		},
		3: {
			id: "q10-angle-eau",
			label: "Angle marqué rapporté à l'eau",
			feedback: "L'angle marqué se lit dans l'acier, pour l'OT réfractée. Il ne décrit ni l'incidence dans l'eau ni la taille du sabot.",
			reviewSkills: ["snell.angle-marque"]
		}
	},
	q11: {
		0: {
			id: "q11-fresnel-monotone",
			label: "Champ proche confondu avec le champ lointain",
			feedback: "La décroissance monotone de la pression est le comportement du champ lointain (Fraunhofer). Dans le champ proche, les interférences font fluctuer fortement la pression sur l'axe.",
			reviewSkills: ["champs.fresnel"]
		},
		1: {
			id: "q11-fresnel-nulle",
			label: "Fluctuations confondues avec une pression nulle",
			feedback: "La pression dans le champ proche n'est pas nulle : elle oscille entre maxima et minima à cause des interférences des ondelettes issues de la face du palpeur.",
			reviewSkills: ["champs.fresnel"]
		},
		3: {
			id: "q11-fresnel-moins6",
			label: "Seuil −6 dB appliqué au champ proche",
			feedback: "Le −6 dB décrit des seuils de divergence ou de dimensionnement, pas la pression dans le champ proche, qui fluctue fortement.",
			reviewSkills: ["champs.fresnel", "champs.divergence"]
		}
	},
	q12: {
		0: {
			id: "q12-n0-inverse",
			label: "Sens de variation de N₀ inversé",
			feedback: "N₀ = D²/4λ est proportionnel à D² : si D diminue, le champ proche raccourcit (et la divergence augmente).",
			reviewSkills: ["champs.fresnel"]
		},
		2: {
			id: "q12-n0-constant",
			label: "N₀ supposé indépendant de D",
			feedback: "D intervient au carré dans N₀ = D²/4λ : changer le diamètre change directement la longueur du champ proche.",
			reviewSkills: ["champs.fresnel"]
		},
		3: {
			id: "q12-n0-infini",
			label: "Petit palpeur confondu avec un champ infini",
			feedback: "Un petit diamètre donne un champ proche court, pas infini : N₀ diminue avec D².",
			reviewSkills: ["champs.fresnel"]
		}
	},
	q13: {
		0: {
			id: "q13-k-moins6",
			label: "Confusion K −6 dB / premier zéro",
			feedback: "K = 0,51 correspond au seuil −6 dB. Le premier zéro de divergence du piston circulaire est K = 1,22.",
			reviewSkills: ["champs.divergence"]
		},
		1: {
			id: "q13-k-moins20",
			label: "Confusion K −20 dB / premier zéro",
			feedback: "K = 0,87 correspond au seuil −20 dB. Le premier zéro (divergence totale) est K = 1,22.",
			reviewSkills: ["champs.divergence"]
		},
		3: {
			id: "q13-k-2",
			label: "Valeur de K inventée",
			feedback: "Les K à connaître sont 1,22 (premier zéro), 0,51 (−6 dB) et 0,87 (−20 dB). K = 2,00 ne correspond à aucun de ces seuils.",
			reviewSkills: ["champs.divergence"]
		}
	},
	q14: {
		0: {
			id: "q14-skip-parcours",
			label: "Distance surface confondue avec le parcours",
			feedback: "t/sin θ n'est pas la distance le long de la surface. Le ½ skip vaut t·tan θ ; le parcours sonore jusqu'à la face opposée vaut t/cos θ.",
			reviewSkills: ["geometrie.skip", "geometrie.profondeur"]
		},
		2: {
			id: "q14-skip-cos",
			label: "Mauvaise fonction trigonométrique",
			feedback: "La distance surface du ½ skip est t·tan θ. Le cosinus sert à convertir le parcours en profondeur : d = P·cos θ.",
			reviewSkills: ["geometrie.skip", "geometrie.profondeur"]
		},
		3: {
			id: "q14-skip-complet",
			label: "Confusion ½ skip / skip complet",
			feedback: "Le skip complet (un V entier) vaut 2t·tan θ. Le ½ skip, qui touche la face opposée, vaut t·tan θ.",
			reviewSkills: ["geometrie.skip"]
		}
	},
	q15: {
		0: {
			id: "q15-profondeur-sin",
			label: "Confusion profondeur / distance projetée",
			feedback: "P·sin θ donne la distance projetée le long de la surface (s). La profondeur est d = P·cos θ, avant le ½ skip.",
			reviewSkills: ["geometrie.profondeur"]
		},
		1: {
			id: "q15-profondeur-tan",
			label: "Tangente utilisée hors skip",
			feedback: "La tangente sert aux distances de skip (t·tan θ). À partir du parcours P, la profondeur est P·cos θ.",
			reviewSkills: ["geometrie.profondeur", "geometrie.skip"]
		},
		3: {
			id: "q15-profondeur-inverse",
			label: "Rapport trigonométrique inversé",
			feedback: "P/cos θ allongerait le parcours au lieu de le projeter : la profondeur est la projection verticale, d = P·cos θ.",
			reviewSkills: ["geometrie.profondeur"]
		}
	},
	q16: {
		0: {
			id: "q16-v1-25",
			label: "Rayon V2 pris pour la V1",
			feedback: "25 mm est un rayon associé à la cale V2. Sur la V1, le point d'émergence se mesure sur le quart de rond R = 100 mm : PE = 100 − L.",
			reviewSkills: ["etalonnage.v1"]
		},
		1: {
			id: "q16-v1-50",
			label: "Rayon V2 pris pour la V1",
			feedback: "50 mm relève de la V2 (ou du trou Ø 50 mm de la V1, qui sert à l'angle). Le PE se mesure sur le rayon de 100 mm.",
			reviewSkills: ["etalonnage.v1"]
		},
		3: {
			id: "q16-v1-300",
			label: "Rayon V1 surestimé",
			feedback: "Le quart de rond de la V1 fait R = 100 mm. C'est sur ce rayon que l'on maximise l'écho pour mesurer le point d'émergence.",
			reviewSkills: ["etalonnage.v1"]
		}
	},
	q17: {
		0: {
			id: "q17-tolerance-05",
			label: "Tolérance d'exemple prise pour une règle universelle",
			feedback: "Aucune tolérance d'angle n'est universelle : celle à appliquer est fixée par la norme ou la procédure applicable au contrôle.",
			reviewSkills: ["etalonnage.verifs"]
		},
		2: {
			id: "q17-tolerance-5",
			label: "Tolérance universelle inventée",
			feedback: "± 5° n'est pas une tolérance d'angle universelle. La tolérance se lit dans le référentiel applicable, pas dans un exemple de formation.",
			reviewSkills: ["etalonnage.verifs"]
		},
		3: {
			id: "q17-tolerance-10",
			label: "Tolérance universelle inventée",
			feedback: "± 10° ne correspond à aucune règle générale : la tolérance d'angle dépend de la norme ou de la procédure applicable.",
			reviewSkills: ["etalonnage.verifs"]
		}
	},
	q18: {
		0: {
			id: "q18-sb-addition",
			label: "Gains en dB additionnés au lieu d'être comparés",
			feedback: "Dans la convention de l'exercice, l'écart se calcule par différence : ΔG = G1 − G2, avec G1 pour le signal et G2 pour le bruit amené à la même hauteur.",
			reviewSkills: ["etalonnage.sb"]
		},
		1: {
			id: "q18-sb-rapport",
			label: "Gains en dB divisés",
			feedback: "Des gains déjà exprimés en dB se comparent par soustraction, pas par division : ΔG = G1 − G2 dans la convention de l'exercice.",
			reviewSkills: ["etalonnage.sb"]
		},
		3: {
			id: "q18-sb-20log",
			label: "20 log appliqué à des gains déjà en dB",
			feedback: "20 log sert à convertir un rapport d'amplitudes en dB. Ici G1 et G2 sont déjà des gains en dB : l'écart est G1 − G2.",
			reviewSkills: ["etalonnage.sb", "grandeurs.db"]
		}
	},
	q19: {
		0: {
			id: "q19-avg-longueur-vraie",
			label: "Diamètre équivalent confondu avec la taille vraie",
			feedback: "L'AVG estime un diamètre équivalent de trou à fond plat : la taille d'un réflecteur plan qui donnerait le même écho, pas la géométrie réelle du défaut.",
			reviewSkills: ["avg.principe"]
		},
		2: {
			id: "q19-avg-angle",
			label: "AVG confondue avec une vérification d'angle",
			feedback: "L'angle du palpeur se vérifie sur cale (V1). L'AVG sert à estimer une taille équivalente à partir de l'amplitude et de la distance.",
			reviewSkills: ["avg.principe", "etalonnage.v1"]
		},
		3: {
			id: "q19-avg-rugosite",
			label: "AVG confondue avec un état de surface",
			feedback: "La rugosité influence le couplage et peut appeler une correction de transfert, mais l'AVG estime un diamètre équivalent de TFP.",
			reviewSkills: ["avg.principe"]
		}
	},
	q20: {
		1: {
			id: "q20-tcg-onde",
			label: "TCG pris pour un mode d'onde",
			feedback: "Le TCG (Time Corrected Gain) est une correction de gain en fonction du temps, pas un mode d'onde.",
			reviewSkills: ["avg.dac-tcg"]
		},
		2: {
			id: "q20-tcg-ot",
			label: "Sigle TCG mal interprété",
			feedback: "TCG signifie Time Corrected Gain : l'appareil augmente le gain avec le temps de vol pour compenser la perte d'amplitude avec la distance.",
			reviewSkills: ["avg.dac-tcg"]
		},
		3: {
			id: "q20-tcg-bloc",
			label: "TCG confondu avec un bloc étalon",
			feedback: "Le TCG est une fonction de l'appareil (correction de gain temporelle), pas un bloc étalon. Les blocs relèvent de l'étalonnage.",
			reviewSkills: ["avg.dac-tcg", "etalonnage.v1"]
		}
	},
	q21: {
		0: {
			id: "q21-moins6-taille-vraie",
			label: "−6 dB appliquée hors de son domaine",
			feedback: "La méthode −6 dB dimensionne les réflecteurs plus grands que le faisceau. Sur un défaut plus petit que le faisceau, elle surestime : on mesure surtout le faisceau.",
			reviewSkills: ["avg.dimensionnement"]
		},
		1: {
			id: "q21-moins6-sous-estime",
			label: "Sens de l'erreur −6 dB inversé",
			feedback: "Sur un petit défaut, la chute de −6 dB survient quand le faisceau quitte le réflecteur : la largeur mesurée est celle du faisceau, donc une surestimation.",
			reviewSkills: ["avg.dimensionnement", "champs.divergence"]
		},
		3: {
			id: "q21-moins6-ot",
			label: "−6 dB réservée à tort aux OT",
			feedback: "Le dimensionnement −6 dB n'est pas réservé aux OT : sa limite est la taille du réflecteur par rapport au faisceau, quel que soit le mode.",
			reviewSkills: ["avg.dimensionnement"]
		}
	},
	q22: {
		0: {
			id: "q22-flocons-surface",
			label: "Flocons pris pour des défauts de surface",
			feedback: "Les flocons sont des discontinuités internes liées à l'hydrogène, dans la masse. Les indications de surface relèvent plutôt des tapures.",
			reviewSkills: ["forge.defauts"]
		},
		2: {
			id: "q22-flocons-retassure",
			label: "Confusion flocons / retassures",
			feedback: "La retassure vient du retrait à la solidification du lingot. Les flocons sont des décohésions internes associées à l'hydrogène, pouvant apparaître après un délai.",
			reviewSkills: ["forge.defauts"]
		},
		3: {
			id: "q22-flocons-trempe",
			label: "Flocons limités à la trempe",
			feedback: "Les flocons peuvent être détectés après un délai de refroidissement, liés à l'hydrogène : ils ne se limitent pas à l'instant de la trempe.",
			reviewSkills: ["forge.defauts"]
		}
	},
	q23: {
		0: {
			id: "q23-iso-10228",
			label: "EN 10228-3 prise pour une ISO",
			feedback: "Le contrôle US des pièces forgées ferritiques relève de la NF EN 10228-3 : ce n'est pas une norme ISO.",
			reviewSkills: ["forge.norme"]
		},
		2: {
			id: "q23-10160-forge",
			label: "Norme des plats appliquée à la forge",
			feedback: "NF EN 10160 concerne les produits plats en acier. Pour les pièces forgées ferritiques/martensitiques, c'est NF EN 10228-3.",
			reviewSkills: ["forge.norme"]
		},
		3: {
			id: "q23-9712-forge",
			label: "Norme du personnel prise pour une norme produit",
			feedback: "ISO 9712 concerne la certification du personnel CND, pas le contrôle des pièces forgées, qui relève de NF EN 10228-3.",
			reviewSkills: ["forge.norme"]
		}
	},
	q24: {
		0: {
			id: "q24-angle-sec",
			label: "Palpeur d'angle sec sur surface rugueuse",
			feedback: "Sur un brut de forge rugueux, un palpeur sec couple mal. Une membrane souple épouse la surface et un couplant adapté améliore le transfert acoustique.",
			reviewSkills: ["forge.norme", "grandeurs.impedance"]
		},
		2: {
			id: "q24-immersion-sans-couplant",
			label: "Immersion sans couplant",
			feedback: "En immersion, l'eau est le couplant : « immergé sans couplant » est contradictoire. Sur brut de forge, la membrane souple avec couplant adapté est l'approche du cahier.",
			reviewSkills: ["forge.norme"]
		},
		3: {
			id: "q24-frequence-grain",
			label: "Fréquence choisie sans tenir compte du grain",
			feedback: "Monter la fréquence aggrave le scattering sur les gros grains. La fréquence se choisit selon le grain, l'état de surface, l'atténuation et la procédure.",
			reviewSkills: ["forge.norme", "ondes.diffusion"]
		}
	},
	q25: {
		0: {
			id: "q25-criteres-appreciation",
			label: "Critères laissés à l'opérateur N1",
			feedback: "Le niveau 2 décide et écrit les critères ; le niveau 1 exécute. Laisser l'acceptation à l'appréciation de l'opérateur casse la logique de la FIT.",
			reviewSkills: ["fit.criteres"]
		},
		2: {
			id: "q25-criteres-photo",
			label: "Photo prise pour un critère",
			feedback: "Une photo documente, elle ne sanctionne pas : les critères d'acceptation doivent être chiffrés ou renvoyés explicitement au sujet/code applicable.",
			reviewSkills: ["fit.criteres"]
		},
		3: {
			id: "q25-criteres-n3",
			label: "Critères renvoyés au seul niveau 3",
			feedback: "Dans une FIT, le niveau 2 rédige l'instruction et y inscrit les critères applicables : ils ne relèvent pas uniquement du niveau 3.",
			reviewSkills: ["fit.criteres"]
		}
	},
	q26: {
		0: {
			id: "q26-balayage-0-500",
			label: "Valeurs d'exemple prises pour des règles",
			feedback: "Aucun couple recouvrement/vitesse n'est universel : la FIT doit fixer ces paramètres selon la norme, le produit et le sujet.",
			reviewSkills: ["fit.parametres"]
		},
		2: {
			id: "q26-balayage-50-10",
			label: "Valeurs d'exemple prises pour des règles",
			feedback: "« Toujours 50 % et 10 mm/s » transforme un exemple en règle. Recouvrement et vitesse se définissent explicitement dans la procédure applicable.",
			reviewSkills: ["fit.parametres"]
		},
		3: {
			id: "q26-balayage-100-1ms",
			label: "Valeurs d'exemple prises pour des règles",
			feedback: "100 % et 1 m/s ne sont pas des valeurs universelles de balayage : la FIT fixe recouvrement et vitesse selon le référentiel et le produit.",
			reviewSkills: ["fit.parametres"]
		}
	},
	q27: {
		0: {
			id: "q27-acier-air-transmission",
			label: "Désaccord d'impédance sous-estimé",
			feedback: "Z_air ≈ 0 : le désaccord acier/air est maximal, la réflexion est quasi totale. C'est pour cela qu'un défaut débouchant fait chuter l'écho de fond.",
			reviewSkills: ["grandeurs.impedance"]
		},
		2: {
			id: "q27-acier-air-ot",
			label: "OT transmise dans l'air",
			feedback: "L'air ne supporte pas le cisaillement : aucune OT ne s'y transmet. À l'interface acier/air, la réflexion est quasi totale.",
			reviewSkills: ["grandeurs.impedance", "ondes.modes"]
		},
		3: {
			id: "q27-acier-air-echo",
			label: "Réflexion totale confondue avec absence d'écho",
			feedback: "Une réflexion quasi totale produit au contraire un écho maximal à l'interface : c'est l'énergie transmise derrière qui devient quasi nulle.",
			reviewSkills: ["grandeurs.impedance"]
		}
	},
	q28: {
		0: {
			id: "q28-lamb-volumiques",
			label: "Modes guidés pris pour des ondes volumiques",
			feedback: "Les ondes de Lamb sont des modes guidés par une plaque ou une paroi, pas des ondes volumiques de pièces massives.",
			reviewSkills: ["ondes.surface-guidees"]
		},
		2: {
			id: "q28-lamb-critique",
			label: "Lamb confondues avec l'au-delà du 2e critique",
			feedback: "Au-delà du 2e angle critique, l'OT volumique ne se réfracte plus ; cela ne crée pas automatiquement des modes de Lamb, qui sont guidés par la géométrie de la paroi.",
			reviewSkills: ["ondes.surface-guidees", "snell.critiques"]
		},
		3: {
			id: "q28-lamb-rayleigh",
			label: "Confusion Lamb / Rayleigh",
			feedback: "Rayleigh est une onde de surface d'un milieu semi-infini ; Lamb désigne des modes guidés de plaque (S0, A0…), dont le comportement dépend de f × épaisseur.",
			reviewSkills: ["ondes.surface-guidees"]
		}
	}
};
function getMisconception(questionId, choiceIndex) {
	return MISCONCEPTIONS[questionId]?.[choiceIndex];
}
var SKILLS = [
	{
		id: "ondes.modes",
		label: "Modes OL et OT",
		chapter: "ondes"
	},
	{
		id: "ondes.surface-guidees",
		label: "Ondes de surface et modes guidés",
		chapter: "ondes",
		prerequisites: ["ondes.modes"]
	},
	{
		id: "ondes.diffusion",
		label: "Grains et diffusion (scattering)",
		chapter: "ondes",
		prerequisites: ["ondes.modes"]
	},
	{
		id: "grandeurs.lambda",
		label: "Longueur d'onde et résonance",
		chapter: "grandeurs",
		prerequisites: ["ondes.modes"]
	},
	{
		id: "grandeurs.impedance",
		label: "Impédance, réflexion et transmission",
		chapter: "grandeurs"
	},
	{
		id: "grandeurs.db",
		label: "Décibels et gain",
		chapter: "grandeurs"
	},
	{
		id: "snell.loi",
		label: "Loi de Snell-Descartes",
		chapter: "snell",
		prerequisites: ["ondes.modes"]
	},
	{
		id: "snell.critiques",
		label: "Angles critiques",
		chapter: "snell",
		prerequisites: ["snell.loi"]
	},
	{
		id: "snell.angle-marque",
		label: "Angle marqué du palpeur",
		chapter: "snell",
		prerequisites: ["snell.critiques"]
	},
	{
		id: "champs.fresnel",
		label: "Champ proche (Fresnel)",
		chapter: "champs",
		prerequisites: ["grandeurs.lambda"]
	},
	{
		id: "champs.divergence",
		label: "Divergence et champ lointain",
		chapter: "champs",
		prerequisites: ["champs.fresnel"]
	},
	{
		id: "geometrie.skip",
		label: "½ skip, skip et distances",
		chapter: "geometrie",
		prerequisites: ["snell.angle-marque"]
	},
	{
		id: "geometrie.profondeur",
		label: "Parcours, profondeur et repli",
		chapter: "geometrie",
		prerequisites: ["geometrie.skip"]
	},
	{
		id: "etalonnage.v1",
		label: "Cale V1 et point d'émergence",
		chapter: "etalonnage",
		prerequisites: ["geometrie.profondeur"]
	},
	{
		id: "etalonnage.verifs",
		label: "Vérifications et tolérances",
		chapter: "etalonnage",
		prerequisites: ["etalonnage.v1"]
	},
	{
		id: "etalonnage.sb",
		label: "Rapport signal / bruit",
		chapter: "etalonnage",
		prerequisites: ["grandeurs.db"]
	},
	{
		id: "avg.principe",
		label: "Principe AVG / DGS",
		chapter: "avg",
		prerequisites: ["champs.fresnel", "grandeurs.db"]
	},
	{
		id: "avg.dac-tcg",
		label: "DAC et TCG",
		chapter: "avg",
		prerequisites: ["avg.principe"]
	},
	{
		id: "avg.dimensionnement",
		label: "Dimensionnement −6 dB / −20 dB",
		chapter: "avg",
		prerequisites: ["avg.dac-tcg", "champs.divergence"]
	},
	{
		id: "forge.defauts",
		label: "Défauts des pièces forgées",
		chapter: "forge"
	},
	{
		id: "forge.norme",
		label: "Norme forge et couplage",
		chapter: "forge",
		prerequisites: ["forge.defauts", "grandeurs.impedance"]
	},
	{
		id: "fit.criteres",
		label: "Critères et responsabilités dans une FIT",
		chapter: "fit"
	},
	{
		id: "fit.parametres",
		label: "Paramètres de balayage d'une FIT",
		chapter: "fit",
		prerequisites: ["fit.criteres"]
	}
];
var SKILL_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
function skillsOfChapter(chapter) {
	return SKILLS.filter((s) => s.chapter === chapter);
}
/** Rattachement de chaque question existante (q1..q28) à ses compétences. */
var QUESTION_TAGGING = {
	q1: {
		skills: ["ondes.modes", "ondes.surface-guidees"],
		difficulty: 2
	},
	q2: {
		skills: ["ondes.modes"],
		difficulty: 1
	},
	q3: {
		skills: ["ondes.diffusion"],
		difficulty: 2
	},
	q4: {
		skills: ["grandeurs.impedance"],
		difficulty: 1
	},
	q5: {
		skills: ["grandeurs.impedance"],
		difficulty: 2
	},
	q6: {
		skills: ["grandeurs.db"],
		difficulty: 2
	},
	q7: {
		skills: ["snell.loi"],
		difficulty: 1
	},
	q8: {
		skills: ["snell.loi", "ondes.modes"],
		difficulty: 1
	},
	q9: {
		skills: ["snell.critiques"],
		difficulty: 2
	},
	q10: {
		skills: ["snell.angle-marque"],
		difficulty: 2
	},
	q11: {
		skills: ["champs.fresnel"],
		difficulty: 1
	},
	q12: {
		skills: ["champs.fresnel"],
		difficulty: 2
	},
	q13: {
		skills: ["champs.divergence"],
		difficulty: 2
	},
	q14: {
		skills: ["geometrie.skip"],
		difficulty: 2
	},
	q15: {
		skills: ["geometrie.profondeur"],
		difficulty: 2
	},
	q16: {
		skills: ["etalonnage.v1"],
		difficulty: 1
	},
	q17: {
		skills: ["etalonnage.verifs"],
		difficulty: 3
	},
	q18: {
		skills: ["etalonnage.sb"],
		difficulty: 2
	},
	q19: {
		skills: ["avg.principe"],
		difficulty: 1
	},
	q20: {
		skills: ["avg.dac-tcg"],
		difficulty: 1
	},
	q21: {
		skills: ["avg.dimensionnement"],
		difficulty: 3
	},
	q22: {
		skills: ["forge.defauts"],
		difficulty: 2
	},
	q23: {
		skills: ["forge.norme"],
		difficulty: 1
	},
	q24: {
		skills: ["forge.norme"],
		difficulty: 3
	},
	q25: {
		skills: ["fit.criteres"],
		difficulty: 2
	},
	q26: {
		skills: ["fit.parametres"],
		difficulty: 3
	},
	q27: {
		skills: ["grandeurs.impedance"],
		difficulty: 2
	},
	q28: {
		skills: ["ondes.surface-guidees"],
		difficulty: 2
	}
};
function taggingOf(questionId) {
	return QUESTION_TAGGING[questionId] ?? {
		skills: [],
		difficulty: 1
	};
}
var QUESTIONS = [
	{
		id: "q1",
		chapter: "ondes",
		q: "Parmi les ondes volumiques OL, OT et l'onde de surface de Rayleigh, laquelle a la plus petite longueur d'onde à fréquence et matériau identiques ?",
		choices: [
			"L'onde longitudinale (OL)",
			"L'onde transversale (OT)",
			"L'onde de surface de Rayleigh",
			"Elles ont toutes la même longueur d'onde"
		],
		answer: 2,
		why: "Pour un matériau donné, la vitesse de Rayleigh est inférieure à celle de l'OT, elle-même inférieure à celle de l'OL : λ = C/f est donc la plus courte pour Rayleigh. OL et onde de compression désignent le même mode."
	},
	{
		id: "q2",
		chapter: "ondes",
		q: "Le déplacement des particules d'une OT est :",
		choices: [
			"Parallèle à la propagation",
			"Perpendiculaire à la propagation",
			"Elliptique dans tout le volume",
			"Nul : seule la pression varie"
		],
		answer: 1,
		why: "OT = cisaillement : particules ⊥ à la direction de propagation. L'elliptique, c'est Rayleigh, et seulement près de la surface."
	},
	{
		id: "q3",
		chapter: "ondes",
		q: "Dans un matériau à gros grains, quelles ondes passent le mieux ?",
		choices: [
			"Les OT",
			"Les OL",
			"Les Rayleigh",
			"Les Lamb"
		],
		answer: 1,
		why: "À f égale, λ_OL > λ_OT : moins de scattering sur les grains. L'EF s'écroule quand même si le grain est trop gros."
	},
	{
		id: "q4",
		chapter: "grandeurs",
		q: "Si Z1 = Z2, à l'interface on observe :",
		choices: [
			"Une réflexion totale",
			"Une transmission totale, aucun écho d'interface",
			"Une inversion de phase systématique",
			"Uniquement de l'OT réfractée"
		],
		answer: 1,
		why: "Er = 0 quand Z1 = Z2. Ce n'est pas « Z grand ⇒ ça passe » : c'est le match d'impédance qui compte."
	},
	{
		id: "q5",
		chapter: "grandeurs",
		q: "Le coefficient d'intensité de réflexion vaut :",
		choices: [
			"(Z1 − Z2) / (Z1 + Z2)",
			"(Z1 − Z2)² / (Z1 + Z2)²",
			"4 Z1 Z2 / (Z1 + Z2)²",
			"2 Z2 / (Z1 + Z2)"
		],
		answer: 1,
		why: "L'intensité est au carré. Sans carré, c'est l'amplitude (et encore, avec Z2 − Z1). 4Z1Z2/(Z1+Z2)² = Et."
	},
	{
		id: "q6",
		chapter: "grandeurs",
		q: "Baisser le gain de 6 dB revient à :",
		choices: [
			"Diviser la puissance par 6",
			"Diviser l'amplitude par 2",
			"Diviser l'amplitude par 6",
			"Diviser l'amplitude par 10"
		],
		answer: 1,
		why: "ΔdB = 20 log(A2/A1). −6 dB ⇒ A2/A1 = 1/2. −20 dB ⇒ 1/10."
	},
	{
		id: "q7",
		chapter: "snell",
		q: "sin θ1 / V1 = sin θ2 / V2 est :",
		choices: [
			"Le rapport d'impédance",
			"La zone de Fresnel",
			"La loi de Snell-Descartes",
			"Le coefficient de transmission"
		],
		answer: 2,
		why: "Snell-Descartes, utilisée pour les angles de réfraction OL et OT."
	},
	{
		id: "q8",
		chapter: "snell",
		q: "Les OT n'existent pas :",
		choices: [
			"Dans l'acier",
			"Dans le plexiglas",
			"Dans les liquides et les gaz",
			"Au-delà de 5 MHz"
		],
		answer: 2,
		why: "Pas de résistance au cisaillement → pas d'OT dans l'eau ni l'air."
	},
	{
		id: "q9",
		chapter: "snell",
		q: "Le premier angle critique correspond à :",
		choices: [
			"OT réfractée à 90°",
			"OL réfractée à 90°",
			"Incidence nulle",
			"Égalité des impédances"
		],
		answer: 1,
		why: "OL plus rapide → elle atteint 90° au premier angle critique. Entre les deux angles critiques, il n'y a plus d'OL volumique réfractée ; l'OT peut encore être réfractée. Au-delà du second, le modèle volumique classique ne donne plus d'OT réfractée non rasante ; des composantes de surface peuvent dépendre de la configuration."
	},
	{
		id: "q10",
		chapter: "snell",
		q: "Un palpeur marqué « 45° » signifie :",
		choices: [
			"Le coin plexi est taillé à 45°",
			"L'OL se réfracte à 45° dans l'acier",
			"L'OT se réfracte à 45° dans l'acier",
			"L'incidence dans l'eau est 45°"
		],
		answer: 2,
		why: "L'angle marqué = angle de l'OT dans l'acier. Le coin plexi d'un 45° est plutôt ~36°."
	},
	{
		id: "q11",
		chapter: "champs",
		q: "Dans le champ proche, la pression acoustique :",
		choices: [
			"Décroît de façon monotone",
			"Est nulle",
			"Fluctue fortement (interférences)",
			"Vaut toujours −6 dB"
		],
		answer: 2,
		why: "Piège classique. La décroissance monotone, c'est Fraunhofer (champ lointain)."
	},
	{
		id: "q12",
		chapter: "champs",
		q: "N₀ = D² / 4λ. Si D diminue, le champ proche :",
		choices: [
			"S'allonge",
			"Raccourcit",
			"Ne change pas",
			"Devient infini"
		],
		answer: 1,
		why: "N₀ proportionnel à D². Petit palpeur → Fresnel court, mais divergence plus grande."
	},
	{
		id: "q13",
		chapter: "champs",
		q: "Le K du premier zéro de divergence (piston circulaire) vaut :",
		choices: [
			"0,51",
			"0,87",
			"1,22",
			"2,00"
		],
		answer: 2,
		why: "1,22 = premier zéro. 0,51 = −6 dB. 0,87 = −20 dB."
	},
	{
		id: "q14",
		chapter: "geometrie",
		q: "Sur une tôle d'épaisseur t, la distance surface d'un ½ skip vaut :",
		choices: [
			"t / sin θ",
			"t · tan θ",
			"t · cos θ",
			"2 t / tan θ"
		],
		answer: 1,
		why: "½ skip = t tan θ. Skip complet = 2 t tan θ. Profondeur = P cos θ."
	},
	{
		id: "q15",
		chapter: "geometrie",
		q: "Un écho d'angle à un parcours P a pour profondeur (avant le ½ skip) :",
		choices: [
			"P sin θ",
			"P tan θ",
			"P cos θ",
			"P / cos θ"
		],
		answer: 2,
		why: "d = P cos θ, s = P sin θ. Après le ½ skip, il faut « replier » avec l'épaisseur."
	},
	{
		id: "q16",
		chapter: "etalonnage",
		q: "Sur une V1, le point d'émergence se mesure sur le rayon :",
		choices: [
			"25 mm",
			"50 mm",
			"100 mm",
			"300 mm"
		],
		answer: 2,
		why: "Quart de rond R = 100 mm. PE = 100 − L. (La V2 utilise 25 ou 50 mm.)"
	},
	{
		id: "q17",
		chapter: "etalonnage",
		q: "Pour vérifier l'angle réel d'un palpeur 45°, la tolérance à appliquer est :",
		choices: [
			"Toujours ± 0,5°",
			"Celle fixée par la norme ou la procédure applicable",
			"Toujours ± 5°",
			"Toujours ± 10°"
		],
		answer: 1,
		why: "La tolérance dépend du référentiel applicable. Une valeur d'exemple de formation ne doit pas être mémorisée comme une tolérance universelle."
	},
	{
		id: "q18",
		chapter: "etalonnage",
		q: "Dans la convention de mesure de cet exercice, l'écart de gain entre le signal et le bruit se calcule par :",
		choices: [
			"G1 + G2",
			"G1 / G2",
			"G1 − G2",
			"20 log(G1/G2)"
		],
		answer: 2,
		why: "Ici ΔG = G1 − G2, avec G1 le gain nécessaire pour le signal et G2 celui nécessaire pour amener le bruit à la même hauteur. Selon la convention utilisée, une marge S/B peut ensuite être exprimée comme une valeur positive."
	},
	{
		id: "q19",
		chapter: "avg",
		q: "La méthode AVG estime :",
		choices: [
			"La longueur vraie du défaut",
			"Un diamètre équivalent de TFP",
			"L'angle du palpeur",
			"La rugosité de surface"
		],
		answer: 1,
		why: "Taille équivalente d'un trou à fond plat, pas la géométrie réelle."
	},
	{
		id: "q20",
		chapter: "avg",
		q: "Le TCG, c'est :",
		choices: [
			"Une correction de gain en fonction du temps, pour coller les échos de référence à la même hauteur",
			"Un type d'onde de surface",
			"Le nom allemand de l'OT",
			"Un bloc étalon ISO 2400"
		],
		answer: 0,
		why: "Le TCG augmente le gain en fonction du temps pour compenser la perte d'amplitude avec la distance. Il poursuit le même objectif que la DAC, mais sous forme de correction électronique."
	},
	{
		id: "q21",
		chapter: "avg",
		q: "La méthode −6 dB sur un défaut plus petit que le faisceau :",
		choices: [
			"Donne la taille vraie",
			"Sous-estime toujours la taille",
			"Surestime souvent (on mesure surtout le faisceau)",
			"Ne s'applique qu'aux OT"
		],
		answer: 2,
		why: "−6 dB est faite pour les réflecteurs plus grands que le faisceau. Sinon → AVG / DAC."
	},
	{
		id: "q22",
		chapter: "forge",
		q: "Les flocons dans un forgeage sont :",
		choices: [
			"Exclusivement des défauts de surface",
			"Des discontinuités internes liées à l'hydrogène, pouvant apparaître après un délai",
			"Des retassures de tête de lingot",
			"Des défauts qui apparaissent uniquement pendant la trempe"
		],
		answer: 1,
		why: "Les flocons sont des discontinuités internes associées à l'hydrogène et peuvent être détectés après un délai. Ils ne doivent pas être présentés comme des défauts éliminables simplement par reforgeage."
	},
	{
		id: "q23",
		chapter: "forge",
		q: "Le contrôle US des pièces forgées ferritiques relève de :",
		choices: [
			"NF EN ISO 10228-3",
			"NF EN 10228-3",
			"NF EN 10160",
			"ISO 9712"
		],
		answer: 1,
		why: "EN 10228-3, pas une ISO. 10160 = plats. 9712 = personnel."
	},
	{
		id: "q24",
		chapter: "forge",
		q: "Sur un brut de forge, quelle approche peut améliorer le couplage et limiter l'influence de la rugosité ?",
		choices: [
			"Un palpeur d'angle 70° sec",
			"Une membrane souple avec un couplant adapté",
			"Un palpeur immergé sans couplant",
			"Une fréquence élevée choisie sans tenir compte du grain"
		],
		answer: 1,
		why: "Une membrane souple peut mieux épouser une surface irrégulière et un couplant adapté améliore le transfert acoustique. La fréquence doit être choisie selon l'état de surface, le matériau, le grain, l'atténuation et la procédure ; aucune fréquence unique n'est universelle."
	},
	{
		id: "q25",
		chapter: "fit",
		q: "Dans une FIT destinée à un niveau 1, les critères d'acceptation :",
		choices: [
			"Peuvent être laissés à l'appréciation de l'opérateur",
			"Doivent être chiffrés (ou renvoyés explicitement au sujet / code)",
			"Sont facultatifs si on joint une photo",
			"Relèvent uniquement du niveau 3"
		],
		answer: 1,
		why: "Le N2 décide et écrit. Le N1 exécute. Rien d'implicite."
	},
	{
		id: "q26",
		chapter: "fit",
		q: "Dans une FIT de contrôle à 100 % d'une plaque, le recouvrement et la vitesse de balayage sont :",
		choices: [
			"Toujours 0 % et 500 mm/s",
			"Des paramètres à fixer explicitement dans la procédure, selon la norme, le produit et le sujet",
			"Toujours 50 % et 10 mm/s",
			"Toujours 100 % et 1 m/s"
		],
		answer: 1,
		why: "Une FIT doit définir les conditions de balayage applicables. Une valeur rencontrée dans un exemple de formation ne doit pas être mémorisée comme une limite universelle."
	},
	{
		id: "q27",
		chapter: "grandeurs",
		q: "Interface acier / air :",
		choices: [
			"Transmission quasi totale",
			"Réflexion quasi totale",
			"Uniquement de l'OT transmise",
			"Aucun écho possible"
		],
		answer: 1,
		why: "Z_air ≈ 0. C'est pour ça qu'un défaut débouchant « mange » l'écho de fond."
	},
	{
		id: "q28",
		chapter: "ondes",
		q: "Les ondes de Lamb sont :",
		choices: [
			"Des ondes volumiques réservées aux pièces massives",
			"Des modes guidés dans des plaques ou parois, dont le comportement dépend notamment de f × épaisseur",
			"Des OT qui apparaissent automatiquement après le 2e angle critique",
			"Des ondes de surface de Rayleigh, avec une autre appellation"
		],
		answer: 1,
		why: "Les modes de Lamb sont guidés par une plaque/paroi et peuvent être symétriques ou antisymétriques (par exemple S0/A0). Il n'existe pas de seuil universel de 3 mm : le produit fréquence × épaisseur et le mode considéré comptent."
	}
];
var LEVEL_LABELS = {
	beginner: "Débutant",
	intermediate: "Intermédiaire",
	advanced: "Avancé"
};
var EXPLANATION_BY_CHAPTER = Object.fromEntries([
	{
		chapter: "ondes",
		notion: "Les modes de propagation OL, OT, Rayleigh et Lamb",
		explanations: {
			beginner: "Une onde ultrasonore est une vibration qui traverse la pièce. Selon la façon dont les particules bougent, on distingue l'onde longitudinale (OL, va-et-vient dans le sens de propagation), l'onde transversale (OT, déplacement perpendiculaire), l'onde de surface de Rayleigh qui reste près de la surface, et les modes de Lamb guidés dans les plaques. L'OL est la plus rapide, l'OT est plus lente, Rayleigh encore plus lente.",
			intermediate: "L'OL, ou onde de compression, déplace les particules parallèlement à la propagation ; l'OT, onde de cisaillement, les déplace perpendiculairement. Dans l'acier, les célérités du cahier sont d'environ 5920 m/s pour l'OL et 3230 m/s pour l'OT. L'OT ne peut pas exister dans les liquides et les gaz, qui ne supportent pas le cisaillement. À fréquence égale, la longueur d'onde λ = C/f est donc la plus grande pour l'OL et la plus petite pour Rayleigh. Dans les matériaux à gros grains, la λ plus grande de l'OL limite la diffusion (scattering).",
			advanced: "À une interface en incidence oblique, une onde se partage entre réflexion et réfraction, avec conversion de mode OL ↔ OT possible : c'est ce que calcule la loi de Snell-Descartes. Les modes de Lamb sont guidés par une plaque ou une paroi ; leur comportement dépend du mode (S0, A0…) et du produit fréquence × épaisseur, sans seuil d'épaisseur universel. Rayleigh combine localement OL et OT avec un mouvement elliptique et une pénétration de l'ordre de 1 λ. En contrôle, un grain grossier fait s'effondrer l'écho de fond par scattering, parfois sans indication de défaut."
		},
		objectives: [
			"Distinguer OL, OT, Rayleigh et Lamb par le mouvement des particules",
			"Ordonner les célérités et en déduire l'ordre des longueurs d'onde",
			"Savoir pourquoi l'OT n'existe pas dans les liquides et les gaz",
			"Relier gros grains, scattering et choix du mode"
		],
		commonErrors: [
			"Attribuer le mouvement elliptique à l'OT dans le volume",
			"Croire que λ est la même pour tous les modes à fréquence égale",
			"Choisir l'OT pour « mieux passer » dans les gros grains"
		]
	},
	{
		chapter: "grandeurs",
		notion: "Longueur d'onde, impédance et décibels",
		explanations: {
			beginner: "Trois outils de calcul commandent presque tout le cahier. La longueur d'onde λ dit la taille des « vagues » dans le matériau. L'impédance Z dit comment un milieu résiste au passage de l'onde : quand deux milieux ont la même impédance, l'onde passe sans écho à l'interface. Le décibel compare des amplitudes : −6 dB, c'est une amplitude divisée par 2.",
			intermediate: "λ = C/f : à célérité fixée, monter la fréquence raccourcit λ, ce qui améliore la résolution mais augmente l'atténuation. L'impédance acoustique vaut Z = ρ × C ; ce qui commande la réflexion, c'est le désaccord |Z1 − Z2|, pas la valeur absolue de Z. Si Z1 = Z2, la transmission est totale ; à l'interface acier/air (Z_air ≈ 0), la réflexion est quasi totale, d'où la chute de l'écho de fond derrière un défaut débouchant.",
			advanced: "En incidence normale, le coefficient d'amplitude réfléchi est r = (Z2 − Z1)/(Z2 + Z1) : négatif (inversion de phase) quand Z2 < Z1, comme acier → air. Les intensités sont au carré : Er = (Z1 − Z2)²/(Z1 + Z2)² et Et = 4 Z1 Z2/(Z1 + Z2)², avec Er + Et = 1. Pour les décibels, ΔdB = 20 log(A2/A1) : −6 dB ⇒ amplitude ÷ 2, −20 dB ⇒ amplitude ÷ 10. L'épaisseur du piézo en résonance fondamentale vaut e = λ/2, soit f = C/(2e)."
		},
		objectives: [
			"Calculer λ = C/f et l'épaisseur de résonance e = λ/2",
			"Distinguer coefficients d'amplitude et d'intensité",
			"Prévoir réflexion/transmission selon le désaccord d'impédance",
			"Convertir des écarts en dB en rapports d'amplitude"
		],
		commonErrors: [
			"Croire qu'une grande impédance « laisse mieux passer » les ondes",
			"Oublier le carré dans le coefficient d'intensité",
			"Lire −6 dB comme une division par 6"
		]
	},
	{
		chapter: "snell",
		notion: "Réfraction et angles critiques",
		explanations: {
			beginner: "Quand une onde change de milieu en biais, elle change de direction : c'est la réfraction. La loi de Snell-Descartes dit de combien elle dévie. Comme l'OL va plus vite que l'OT, elle dévie davantage et finit par raser l'interface la première : c'est le premier angle critique. L'angle écrit sur un palpeur (45°, 60°, 70°) est l'angle de l'OT dans l'acier, pas l'angle du sabot en plexiglas.",
			intermediate: "La loi s'écrit sin θ1/V1 = sin θ2/V2 et s'applique séparément à l'OL et à l'OT : une même incidence produit deux angles réfractés distincts, l'OL toujours plus ouvert. Si sin θ1 × V2/V1 dépasse 1, l'onde correspondante ne se réfracte plus : elle rase l'interface. L'OL atteint 90° au premier angle critique ; entre les deux angles critiques, seule l'OT volumique est réfractée, ce qui est le régime de travail des palpeurs d'angle.",
			advanced: "Eau → acier avec les célérités du cahier (1480 / 5950 / 3200 m/s) : θc1 = arcsin(1480/5950) ≈ 14,4° et θc2 = arcsin(1480/3200) ≈ 27,5°. Pour plexiglas → acier, le tableau du cahier donne environ 26,8° et 56,1°. L'angle du coin se calcule à l'envers : pour un palpeur 45°, θ_plexi = arcsin(sin 45° × 2680/3230) ≈ 36°. Au-delà du second critique, l'OT volumique ne se réfracte plus ; des composantes de surface peuvent exister selon la configuration, sans règle catégorique."
		},
		objectives: [
			"Appliquer sin θ1/V1 = sin θ2/V2 à l'OL et à l'OT",
			"Identifier le premier et le second angle critique",
			"Expliquer pourquoi l'OL rase avant l'OT",
			"Interpréter l'angle marqué d'un palpeur"
		],
		commonErrors: [
			"Inverser l'ordre des deux angles critiques",
			"Prendre l'angle marqué pour l'angle du sabot",
			"Attribuer l'angle marqué à l'OL réfractée"
		]
	},
	{
		chapter: "champs",
		notion: "Champ proche, champ lointain et divergence",
		explanations: {
			beginner: "Juste devant le palpeur, le faisceau n'est pas encore « rangé » : la pression monte et descend fortement, c'est le champ proche. Plus loin, le faisceau s'élargit régulièrement et la pression diminue tranquillement : c'est le champ lointain. Un petit palpeur donne un champ proche court mais un faisceau plus divergent.",
			intermediate: "Dans le champ proche (zone de Fresnel), les ondelettes issues de la face du palpeur interfèrent : la pression sur l'axe oscille, avec un dernier maximum à N₀. Sa longueur vaut N₀ = D²/4λ : elle croît avec le carré du diamètre et raccourcit quand D diminue. Dans le champ lointain (Fraunhofer), la pression décroît environ en 1/r et le faisceau diverge d'autant plus que λ/D est grand.",
			advanced: "La formule exacte du champ proche est N = (D² − λ²)/(4λ), l'approximation D²/4λ suffisant dès que D ≫ λ. Exemple du cahier : palpeur Ø 20 mm, 2 MHz, acier 5920 m/s → λ = 2,96 mm et N₀ = 33,8 mm. La divergence suit sin Θ = K·λ/D avec K = 1,22 pour le premier zéro, 0,51 à −6 dB et 0,87 à −20 dB. La zone de sensibilité autour de N₀ (pression au-dessus de −6 dB du maximum) s'étend approximativement de (2/3)N₀ à 2N₀ — approximation pédagogique, pas une définition normative de zone focale."
		},
		objectives: [
			"Décrire le comportement de la pression en champ proche et lointain",
			"Calculer N₀ = D²/4λ et son sens de variation",
			"Associer les K 1,22 / 0,51 / 0,87 à leurs seuils",
			"Relier divergence, D et fréquence"
		],
		commonErrors: [
			"Décrire le champ proche comme une décroissance monotone",
			"Confondre K = 0,51 (−6 dB) et K = 1,22 (premier zéro)",
			"Croire qu'un petit palpeur allonge le champ proche"
		]
	},
	{
		chapter: "geometrie",
		notion: "Skip, parcours et profondeur en palpeur d'angle",
		explanations: {
			beginner: "Avec un palpeur d'angle, le faisceau traverse la tôle en diagonale et rebondit sur la face opposée, comme un V. La distance au sol pour toucher la face opposée s'appelle le ½ skip ; le V complet, le skip. Pour placer un défaut, on convertit le parcours lu sur l'écran en profondeur et en distance le long de la surface, mesurée depuis le point d'émergence du faisceau.",
			intermediate: "Sur une tôle d'épaisseur t, ½ skip = t·tan θ et skip = 2t·tan θ. Avant le ½ skip, un écho au parcours P se place par d = P·cos θ (profondeur) et s = P·sin θ (distance projetée depuis le point d'émergence, pas depuis le talon du sabot). Plus l'angle est ouvert, plus il faut de place devant le cordon et plus le parcours est long.",
			advanced: "Après le ½ skip, le faisceau a rebondi : la profondeur se « replie », d = 2t − P·cos θ entre ½ skip et skip. Exemple du cahier : t = 20 mm, θ = 45° → ½ skip = 20 mm, P_½ = 28,3 mm ; à 70°, ½ skip = 54,9 mm et P_½ = 58,5 mm. Un écho « profond » sur l'A-scan peut donc être un rebond : toujours convertir P → (s, d) avec l'épaisseur et croiser avec un second angle ou l'autre face si elle est accessible."
		},
		objectives: [
			"Calculer ½ skip et skip pour une épaisseur et un angle donnés",
			"Convertir un parcours P en profondeur et distance projetée",
			"Appliquer le repli de profondeur après le ½ skip",
			"Mesurer les distances depuis le point d'émergence"
		],
		commonErrors: [
			"Confondre ½ skip (t·tan θ) et skip complet (2t·tan θ)",
			"Prendre P·sin θ pour la profondeur",
			"Oublier le repli après le ½ skip et surestimer la profondeur"
		]
	},
	{
		chapter: "etalonnage",
		notion: "Étalonnage sur cales V1/V2 et vérifications",
		explanations: {
			beginner: "Avant de contrôler, on règle l'appareil sur des cales de référence dont on connaît la géométrie. La cale V1 sert notamment à régler la base de temps et à mesurer le point d'émergence — l'endroit exact où le faisceau sort du sabot. On vérifie aussi l'angle réel du palpeur et le rapport entre le signal utile et le bruit de fond.",
			intermediate: "Sur la V1, le quart de rond fait R = 100 mm : en maximisant l'écho, on lit la distance L au réglet et le point d'émergence vaut PE = 100 − L. Le trou Ø 50 mm permet de contrôler l'angle de réfraction. Pour le rapport signal/bruit, on note le gain G1 qui amène l'écho de référence à la hauteur choisie, puis le gain G2 qui amène le bruit à la même hauteur : dans la convention du cahier, ΔG = G1 − G2.",
			advanced: "La caractérisation de l'équipement complet relève de NF EN ISO 22232-3:2020 ; le bloc n°1 est spécifié par ISO 2400 et le n°2 par ISO 7963:2022 — toujours vérifier l'édition exigée par le sujet ou la procédure. Exemple du cahier : L = 91 mm, PE = 16 mm → tan α = (91 + 16 − 35)/70 ≈ 1,029, soit α ≈ 45,8°, comparé à la tolérance de la procédure applicable (l'exemple pédagogique utilise ± 2°). Les valeurs de linéarité et les tolérances d'exemple ne doivent jamais être mémorisées comme des tolérances universelles. Une correction de transfert ajuste le gain si le matériau contrôlé diffère du bloc de référence."
		},
		objectives: [
			"Mesurer le point d'émergence sur la V1 (PE = 100 − L)",
			"Vérifier l'angle réel et appliquer la tolérance du référentiel",
			"Calculer l'écart signal/bruit ΔG = G1 − G2 dans la convention du cahier",
			"Citer les référentiels d'étalonnage et leurs éditions à vérifier"
		],
		commonErrors: [
			"Mesurer le PE sur un rayon de 25 ou 50 mm (V2) au lieu de 100 mm",
			"Mémoriser une tolérance d'angle universelle",
			"Appliquer 20 log à des gains déjà exprimés en dB"
		]
	},
	{
		chapter: "avg",
		notion: "AVG, DAC, TCG et dimensionnement",
		explanations: {
			beginner: "Un écho ne dit pas directement la taille d'un défaut : un petit défaut proche peut donner le même écho qu'un plus gros éloigné. La méthode AVG compare l'écho du défaut aux courbes du palpeur pour estimer la taille d'un trou à fond plat qui donnerait le même écho : un diamètre équivalent, pas la vraie géométrie. La DAC et le TCG corrigent l'effet de la distance pour comparer les échos à armes égales.",
			intermediate: "L'AVG (DGS) utilise la distance réduite D = PS/N, rapport du parcours au champ proche, et des courbes propres au palpeur. La DAC relève l'écho d'un même réflecteur à plusieurs profondeurs pour tracer une courbe amplitude-distance ; le TCG obtient le même effet par une correction électronique du gain en fonction du temps. Pour les réflecteurs plus grands que le faisceau, on dimensionne par balayage : positions où l'écho chute de −6 dB (demi-amplitude) ou de −20 dB (A/10).",
			advanced: "Exemple du cahier : palpeur Ø 10 mm, 4 MHz → N = 16,9 mm ; EF à 100 mm (D_EF ≈ 6), écho défaut à 59 mm (D_ED ≈ 3,5), +13 dB de lecture → lecture AVG à 24 dB, G ≈ 0,7, soit Φ_éq = 0,7 × 10 = 7 mm de TFP équivalent. Φ_éq n'est pas la taille vraie : un crique débouchant et une soufflure peuvent partager le même Φ_éq. Sur un défaut plus petit que le faisceau, la méthode −6 dB surestime car elle mesure surtout la largeur du faisceau ; c'est pour cela qu'AVG et DAC existent. Sur pièce réelle, une correction de transfert s'ajoute souvent."
		},
		objectives: [
			"Expliquer ce qu'est un diamètre équivalent de TFP",
			"Distinguer AVG, DAC et TCG",
			"Choisir entre amplitude (AVG/DAC) et balayage (−6 dB / −20 dB)",
			"Savoir pourquoi −6 dB surestime les petits défauts"
		],
		commonErrors: [
			"Présenter Φ_éq comme la longueur vraie du défaut",
			"Confondre DAC (courbe mesurée) et TCG (correction électronique)",
			"Appliquer −6 dB à un défaut plus petit que le faisceau"
		]
	},
	{
		chapter: "forge",
		notion: "Contrôle des pièces forgées et défauts associés",
		explanations: {
			beginner: "Les pièces forgées ont leurs défauts typiques : les retassures, restes du retrait du lingot souvent côté tête ; les tapures, fentes de surface liées au refroidissement ; et les flocons, petites discontinuités internes liées à l'hydrogène qui peuvent apparaître après un délai. La surface brute de forge est rugueuse : le couplage demande une membrane souple et un couplant adapté.",
			intermediate: "Le contrôle US des pièces forgées ferritiques/martensitiques relève de NF EN 10228-3 (l'austénitique a sa propre partie, EN 10228-4). Les discontinuités s'orientent en général dans le sens du fibrage : un palpeur droit voit mal un crique parallèle au faisceau, il faut penser l'incidence. La retassure donne une forte amplitude avec chute nette de l'écho de fond ; la tapure est une indication de surface ; les flocons sont des réflecteurs internes nombreux et diffus.",
			advanced: "L'EN 10228-3 distingue 4 types de pièces selon la forme et le mode de production (1 à 3 simples, 4 complexes), les classes de qualité et d'enregistrement étant définies séparément. La finition de surface requise est liée à la classe selon le tableau de la norme ; aucune valeur unique ne doit être mémorisée comme limite universelle. En pratique : palpeurs droits d'abord sur les sections accessibles, angles si le fibrage ou la géométrie l'exigent ; idéalement contrôler après normalisation et usinage pour limiter le scattering. Les flocons relèvent de la maîtrise de l'élaboration et des traitements, pas d'un simple reforgeage."
		},
		objectives: [
			"Distinguer retassures, tapures et flocons",
			"Citer le référentiel EN 10228-3 et son périmètre",
			"Adapter couplage et fréquence à l'état de surface et au grain",
			"Tenir compte du fibrage dans le choix des incidences"
		],
		commonErrors: [
			"Présenter les flocons comme des défauts de surface",
			"Citer « NF EN ISO 10228-3 » ou NF EN 10160 pour la forge",
			"Choisir une fréquence élevée sans tenir compte du grain"
		]
	},
	{
		chapter: "fit",
		notion: "Rédiger une FIT qu'un niveau 1 peut exécuter sans décider",
		explanations: {
			beginner: "Une FIT (Fiche d'Instruction de Travail) est le mode d'emploi écrit du contrôle : matériel, réglages, balayage, seuils et critères d'acceptation. Le niveau 2 la rédige pour un niveau 1 : tout ce que l'opérateur ne peut pas décider seul doit être écrit, en valeurs chiffrées. Une FIT complète se termine par une sanction claire : accepté ou rebut.",
			intermediate: "La FIT fixe explicitement les paramètres de balayage — recouvrement et vitesse — selon la norme, le produit et le sujet : aucune valeur d'exemple ne vaut règle universelle. Les critères d'acceptation sont chiffrés ou renvoyés explicitement au sujet/code applicable, jamais laissés à l'appréciation de l'opérateur. Le rapport contient au minimum le numéro de pièce, les cotes, la date, le nom et le niveau du contrôleur, le type et le numéro d'appareil et de palpeur, la cartographie et la sanction.",
			advanced: "L'exemple du cahier est une instruction de contrôle manuel à 100 % d'une plaque selon NF EN 10160 (édition publiée 1999 pour les produits plats 6 à 200 mm ; vérifier le référentiel contractuel). La structure suit : personnel (opérateur au minimum niveau 1 selon NF EN ISO 9712), matériel vérifié, préparation de surface, réglages sur bloc V1 selon la procédure et l'ISO 22232-3:2020, CAD sur cale à gradins, balayage 100 % aux paramètres définis, délimitation des indications selon les seuils du sujet, cartographie avec repère d'axes et échelles, décision par le niveau 2. Mémo de rédaction : phrases impératives, valeurs chiffrées, pas de « éventuellement » ; les xxx se tirent du sujet, pas de la mémoire."
		},
		objectives: [
			"Structurer une FIT du matériel à la sanction",
			"Chiffrer ou référencer explicitement les critères d'acceptation",
			"Fixer recouvrement et vitesse de balayage dans la procédure",
			"Rédiger pour un niveau 1 : impératif, valeurs, rien d'implicite"
		],
		commonErrors: [
			"Laisser les critères d'acceptation à l'appréciation de l'opérateur",
			"Mémoriser un couple recouvrement/vitesse universel",
			"Remplacer un critère par une photo jointe"
		]
	}
].map((e) => [e.chapter, e]));
function explanationForChapter(chapter) {
	return EXPLANATION_BY_CHAPTER[chapter];
}
/** Niveau d'explication adapté à une maîtrise (0–100). */
function levelForMastery(mastery) {
	if (mastery < 40) return "beginner";
	if (mastery < 75) return "intermediate";
	return "advanced";
}
/** Niveau suivant pour « Explique-moi autrement » (cycle). */
function nextLevel(level) {
	if (level === "beginner") return "intermediate";
	if (level === "intermediate") return "advanced";
	return "beginner";
}
/**
* Moteur pédagogique du formateur intelligent.
*
* Fonctions pures et testables : profil apprenant par compétence, calcul de
* maîtrise (pondération par difficulté + décroissance temporelle), répétition
* espacée simplifiée (type SM-2), détection des lacunes et génération de
* séances adaptatives. Aucun appel réseau : tout est calculé localement.
*/
var DAY = 864e5;
function emptySkillState() {
	return {
		attempts: 0,
		successes: 0,
		mastery: 0,
		streak: 0,
		intervalDays: 0,
		lastAttemptAt: null,
		nextReviewAt: null,
		errorCounts: {}
	};
}
function createEmptyProfile(now) {
	return {
		version: 1,
		createdAt: now,
		updatedAt: now,
		skills: {},
		history: []
	};
}
function difficultyWeight(d) {
	return d === 1 ? .8 : d === 2 ? 1 : 1.25;
}
/**
* Intervalle de révision (jours) après une réponse, logique SM-2 simplifiée :
* échec → 10 minutes (même séance / jour même) ;
* réussite hésitante → 1 jour ;
* réussite → 3 / 7 / 15 / 30 jours selon la série de réussites.
*/
function nextIntervalDays(correct, streakAfter, durationMs) {
	if (!correct) return 10 / 1440;
	if (durationMs != null && durationMs > 45e3) return 1;
	if (streakAfter <= 1) return 3;
	if (streakAfter === 2) return 7;
	if (streakAfter === 3) return 15;
	return 30;
}
/** Maîtrise effective : maîtrise brute décrue avec le temps écoulé. */
function computeMastery(state, now) {
	if (state.attempts === 0 || state.lastAttemptAt == null) return 0;
	const daysSince = Math.max(0, (now - state.lastAttemptAt) / DAY);
	const decay = Math.exp(-daysSince / 100);
	return clamp100(state.mastery * (.65 + .35 * decay));
}
function clamp100(v) {
	return Math.max(0, Math.min(100, Math.round(v * 10) / 10));
}
function updateSkill(prev, correct, difficulty, misconceptionId, now, durationMs) {
	const w = difficultyWeight(difficulty);
	const streak = correct ? prev.streak + 1 : 0;
	let mastery;
	if (correct) {
		mastery = prev.mastery + (100 - prev.mastery) * .35 * w;
		if (durationMs != null && durationMs > 45e3) mastery = prev.mastery + (100 - prev.mastery) * .15 * w;
	} else mastery = prev.mastery * .55;
	const intervalDays = nextIntervalDays(correct, streak, durationMs);
	const errorCounts = { ...prev.errorCounts };
	if (!correct && misconceptionId) errorCounts[misconceptionId] = (errorCounts[misconceptionId] ?? 0) + 1;
	return {
		attempts: prev.attempts + 1,
		successes: prev.successes + (correct ? 1 : 0),
		mastery: clamp100(mastery),
		streak,
		intervalDays,
		lastAttemptAt: now,
		nextReviewAt: now + intervalDays * DAY,
		errorCounts
	};
}
/**
* Enregistre une réponse et renvoie un nouveau profil (fonction pure).
* Met à jour toutes les compétences rattachées à la question.
*/
function recordAnswer(profile, question, choice, now, durationMs) {
	const correct = choice === question.answer;
	const misconception = correct ? void 0 : getMisconception(question.id, choice);
	const { skills, difficulty } = taggingOf(question.id);
	const nextSkills = { ...profile.skills };
	for (const skillId of skills) nextSkills[skillId] = updateSkill(nextSkills[skillId] ?? emptySkillState(), correct, difficulty, misconception?.id, now, durationMs);
	const record = {
		questionId: question.id,
		choice,
		correct,
		misconceptionId: misconception?.id,
		at: now,
		durationMs
	};
	return {
		...profile,
		updatedAt: now,
		skills: nextSkills,
		history: [...profile.history, record]
	};
}
function skillState(profile, skillId) {
	return profile.skills[skillId] ?? emptySkillState();
}
function skillMastery(profile, skillId, now) {
	return computeMastery(skillState(profile, skillId), now);
}
/** Maîtrise globale : moyenne des compétences déjà évaluées (0 si aucune). */
function globalMastery(profile, now) {
	const attempted = SKILLS.filter((s) => skillState(profile, s.id).attempts > 0);
	if (attempted.length === 0) return 0;
	return clamp100(attempted.reduce((acc, s) => acc + skillMastery(profile, s.id, now), 0) / attempted.length);
}
/** Part des compétences déjà évaluées, en %. */
function coverage(profile) {
	const attempted = SKILLS.filter((s) => skillState(profile, s.id).attempts > 0).length;
	return Math.round(attempted / SKILLS.length * 100);
}
function chapterMastery(profile, chapter, now) {
	const skills = skillsOfChapter(chapter).filter((s) => skillState(profile, s.id).attempts > 0);
	if (skills.length === 0) return null;
	return clamp100(skills.reduce((acc, s) => acc + skillMastery(profile, s.id, now), 0) / skills.length);
}
/** Compétences dont la révision est due (nextReviewAt <= now), plus en retard d'abord. */
function dueSkills(profile, now) {
	return SKILLS.filter((s) => {
		const st = skillState(profile, s.id);
		return st.attempts > 0 && st.nextReviewAt != null && st.nextReviewAt <= now;
	}).sort((a, b) => {
		return (skillState(profile, a.id).nextReviewAt ?? now) - (skillState(profile, b.id).nextReviewAt ?? now);
	}).map((s) => s.id);
}
/** Compétences évaluées les plus faibles (maîtrise croissante, erreurs en départage). */
function weakestSkills(profile, now, count = 3) {
	return SKILLS.filter((s) => skillState(profile, s.id).attempts > 0).sort((a, b) => {
		const ma = skillMastery(profile, a.id, now);
		const mb = skillMastery(profile, b.id, now);
		if (ma !== mb) return ma - mb;
		const ea = totalErrors(skillState(profile, a.id));
		return totalErrors(skillState(profile, b.id)) - ea;
	}).slice(0, count).map((s) => s.id);
}
function totalErrors(state) {
	return Object.values(state.errorCounts).reduce((a, b) => a + b, 0);
}
/** Erreurs les plus fréquentes, comptées une fois par réponse (historique). */
function topMisconceptions(profile, count = 3) {
	const totals = /* @__PURE__ */ new Map();
	for (const r of profile.history) if (r.misconceptionId) totals.set(r.misconceptionId, (totals.get(r.misconceptionId) ?? 0) + 1);
	return [...totals.entries()].map(([id, n]) => ({
		id,
		count: n
	})).sort((a, b) => b.count - a.count).slice(0, count);
}
/** Questions déjà ratées au moins une fois (pour « réviser mes erreurs »). */
function errorQuestionIds(profile) {
	const seen = /* @__PURE__ */ new Set();
	for (const r of profile.history) if (!r.correct) seen.add(r.questionId);
	return [...seen];
}
function questionScore(profile, q, now, mode, focus) {
	const { skills, difficulty } = taggingOf(q.id);
	const masteries = skills.map((id) => skillMastery(profile, id, now));
	const minMastery = masteries.length ? Math.min(...masteries) : 0;
	const due = new Set(dueSkills(profile, now));
	const isDue = skills.some((id) => due.has(id));
	const inFocus = skills.some((id) => focus.has(id));
	const attempted = skills.some((id) => skillState(profile, id).attempts > 0);
	let score = 0;
	if (mode === "errors") score += errorQuestionIds(profile).includes(q.id) ? 100 : -100;
	if (mode === "due") score += isDue ? 100 : -50;
	if (mode === "harder") score += difficulty * 20 + (attempted ? minMastery / 5 : -20);
	if (inFocus) score += 40;
	if (isDue) score += 25;
	if (!attempted) score += 5;
	score += (100 - minMastery) / 4;
	score += difficulty * 2;
	return score;
}
/**
* Sélectionne des questions adaptées au profil, ordonnées de façon
* progressive (difficulté croissante à score comparable).
*/
function pickAdaptiveQuestions(profile, now, options = {}) {
	const count = options.count ?? 5;
	const mode = options.mode ?? "adaptive";
	const pool = options.questions ?? QUESTIONS;
	const focus = new Set(options.skillIds ?? (mode === "adaptive" ? [...dueSkills(profile, now), ...weakestSkills(profile, now, 3)] : []));
	return pool.map((q) => ({
		q,
		score: questionScore(profile, q, now, mode, focus)
	})).filter((x) => x.score > -50).sort((a, b) => b.score - a.score).slice(0, count).map((x) => x.q).sort((a, b) => {
		const da = taggingOf(a.id).difficulty;
		const db = taggingOf(b.id).difficulty;
		if (da !== db) return da - db;
		return Math.min(...taggingOf(a.id).skills.map((id) => skillMastery(profile, id, now)), 100) - Math.min(...taggingOf(b.id).skills.map((id) => skillMastery(profile, id, now)), 100);
	});
}
/**
* Génère la prochaine séance : compétence prioritaire (révision due la plus
* faible, sinon compétence la plus faible, sinon première non évaluée),
* explication au niveau adapté et questions progressives ciblées.
*/
function recommendNextSession(profile, now, count = 5) {
	const due = dueSkills(profile, now);
	const weak = weakestSkills(profile, now, 3);
	const unattempted = SKILLS.find((s) => skillState(profile, s.id).attempts === 0);
	let skillId;
	let rationale;
	if (due.length > 0) {
		skillId = [...due].sort((a, b) => skillMastery(profile, a, now) - skillMastery(profile, b, now))[0];
		rationale = "Révision due : cette notion revient à échéance et reste fragile.";
	} else if (weak.length > 0) {
		skillId = weak[0];
		rationale = "C'est ta compétence la plus faible actuellement : on la consolide.";
	} else if (unattempted) {
		skillId = unattempted.id;
		rationale = "Diagnostic : commençons par évaluer cette compétence.";
	} else {
		skillId = SKILLS[0].id;
		rationale = "Entretien : on vérifie que les acquis tiennent.";
	}
	const skill = SKILL_BY_ID[skillId];
	const mastery = skillMastery(profile, skillId, now);
	const questions = pickAdaptiveQuestions(profile, now, {
		count,
		mode: "adaptive",
		skillIds: [
			skillId,
			...due,
			...weak
		]
	});
	return {
		skillId,
		skillLabel: skill?.label ?? skillId,
		chapter: skill?.chapter ?? "",
		level: levelForMastery(mastery),
		rationale,
		questionIds: questions.map((q) => q.id),
		dueCount: due.length
	};
}
/**
* Persistance locale du profil apprenant (zustand/persist, clé séparée).
* Le profil reste sur l'appareil : aucun envoi réseau.
*/
function isValidProfile(value) {
	if (typeof value !== "object" || value === null) return false;
	const p = value;
	return p.version === 1 && typeof p.createdAt === "number" && typeof p.skills === "object" && p.skills !== null && Array.isArray(p.history);
}
var useLearnerStore = create()(persist((set, get) => ({
	profile: createEmptyProfile(Date.now()),
	recordAnswer: (question, choice, durationMs) => {
		set({ profile: recordAnswer(get().profile, question, choice, Date.now(), durationMs) });
	},
	resetProfile: () => {
		set({ profile: createEmptyProfile(Date.now()) });
	},
	exportProfile: () => JSON.stringify(get().profile, null, 2),
	importProfile: (json) => {
		try {
			const parsed = JSON.parse(json);
			if (!isValidProfile(parsed)) return false;
			set({ profile: parsed });
			return true;
		} catch {
			return false;
		}
	}
}), {
	name: "cahier-us-learner",
	partialize: (state) => ({ profile: state.profile })
}));
//#endregion
export { useLearnerStore as C, topMisconceptions as S, recommendNextSession as _, SKILLS as a, skillsOfChapter as b, chapterMastery as c, errorQuestionIds as d, explanationForChapter as f, pickAdaptiveQuestions as g, nextLevel as h, QUESTIONS as i, coverage as l, globalMastery as m, LEVEL_LABELS as n, SKILL_BY_ID as o, getMisconception as p, MISCONCEPTIONS as r, buttonVariants as s, Button as t, dueSkills as u, skillMastery as v, weakestSkills as w, taggingOf as x, skillState as y };
