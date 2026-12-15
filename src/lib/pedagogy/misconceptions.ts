/**
 * Bibliothèque d'erreurs pédagogiques (misconceptions).
 *
 * Pour chaque proposition incorrecte des 28 questions, on identifie l'erreur
 * de raisonnement probable et on fournit un feedback correctif spécifique.
 * Les feedbacks s'appuient sur le champ `why` des questions et sur les
 * contenus des chapitres du cahier — aucune valeur normative n'est inventée.
 */

export type Misconception = {
  id: string;
  /** Libellé court de l'erreur, affiché à l'apprenant. */
  label: string;
  /** Feedback correctif spécifique (1 à 2 phrases). */
  feedback: string;
  /** Compétences à retravailler en priorité. */
  reviewSkills: string[];
};

/** questionId -> (index du choix incorrect -> erreur identifiée) */
export const MISCONCEPTIONS: Record<string, Record<number, Misconception>> = {
  q1: {
    0: {
      id: "q1-ol-plus-courte",
      label: "Inversion de l'ordre des célérités",
      feedback:
        "L'OL est le mode le plus rapide : à fréquence égale, λ = C/f est donc la plus grande pour l'OL, pas la plus petite. L'ordre est C_OL > C_OT > C_Rayleigh.",
      reviewSkills: ["ondes.modes"],
    },
    1: {
      id: "q1-ot-plus-courte",
      label: "Oubli de la lenteur de Rayleigh",
      feedback:
        "L'OT est plus lente que l'OL, mais l'onde de Rayleigh est encore plus lente que l'OT : c'est elle qui a la plus petite longueur d'onde des trois.",
      reviewSkills: ["ondes.surface-guidees", "ondes.modes"],
    },
    3: {
      id: "q1-lambda-independante",
      label: "λ supposée indépendante du mode",
      feedback:
        "À fréquence égale, λ = C/f dépend de la célérité du mode : les trois modes n'ont pas la même longueur d'onde.",
      reviewSkills: ["ondes.modes", "grandeurs.lambda"],
    },
  },
  q2: {
    0: {
      id: "q2-ot-parallele",
      label: "Confusion OL / OT",
      feedback:
        "Le déplacement parallèle à la propagation, c'est l'OL (compression). L'OT est une onde de cisaillement : déplacement perpendiculaire à la propagation.",
      reviewSkills: ["ondes.modes"],
    },
    2: {
      id: "q2-ot-elliptique",
      label: "Confusion OT / Rayleigh",
      feedback:
        "Le mouvement elliptique est celui de l'onde de Rayleigh, et seulement près de la surface. Dans le volume, l'OT déplace les particules perpendiculairement à la propagation.",
      reviewSkills: ["ondes.modes", "ondes.surface-guidees"],
    },
    3: {
      id: "q2-ot-pression",
      label: "OT réduite à une onde de pression",
      feedback:
        "L'OT est une onde de cisaillement : les particules se déplacent réellement, perpendiculairement à la propagation. Ce n'est pas une simple variation de pression.",
      reviewSkills: ["ondes.modes"],
    },
  },
  q3: {
    0: {
      id: "q3-ot-gros-grains",
      label: "Sensibilité confondue avec pénétration",
      feedback:
        "L'OT est plus sensible aux petites discontinuités (λ plus courte), mais dans les gros grains cette λ courte diffuse davantage : l'OL passe mieux.",
      reviewSkills: ["ondes.diffusion", "ondes.modes"],
    },
    2: {
      id: "q3-rayleigh-gros-grains",
      label: "Mode de surface utilisé en volume",
      feedback:
        "L'onde de Rayleigh reste près de la surface (≈ 1 λ) : elle ne traverse pas le volume d'une pièce à gros grains.",
      reviewSkills: ["ondes.surface-guidees", "ondes.diffusion"],
    },
    3: {
      id: "q3-lamb-gros-grains",
      label: "Modes guidés hors contexte",
      feedback:
        "Les ondes de Lamb sont des modes guidés de plaques/parois : ce n'est pas la réponse pour traverser un matériau massif à gros grains, où l'OL limite le scattering.",
      reviewSkills: ["ondes.diffusion", "ondes.surface-guidees"],
    },
  },
  q4: {
    0: {
      id: "q4-z-egaux-reflexion",
      label: "Réflexion supposée systématique à l'interface",
      feedback:
        "Quand Z1 = Z2, le coefficient de réflexion est nul : l'interface devient acoustiquement invisible, il n'y a pas d'écho d'interface.",
      reviewSkills: ["grandeurs.impedance"],
    },
    2: {
      id: "q4-z-egaux-phase",
      label: "Inversion de phase supposée systématique",
      feedback:
        "L'inversion de phase dépend du signe de (Z2 − Z1) : si Z1 = Z2, il n'y a pas de réflexion du tout, donc pas d'inversion.",
      reviewSkills: ["grandeurs.impedance"],
    },
    3: {
      id: "q4-z-egaux-ot",
      label: "Conversion de mode invoquée sans incidence oblique",
      feedback:
        "La conversion OL ↔ OT suppose une incidence oblique. Ici, Z1 = Z2 donne une transmission totale sans écho d'interface.",
      reviewSkills: ["grandeurs.impedance", "snell.loi"],
    },
  },
  q5: {
    0: {
      id: "q5-amplitude-intensite",
      label: "Confusion amplitude / intensité",
      feedback:
        "(Z1 − Z2)/(Z1 + Z2) est de la forme d'un coefficient d'amplitude. L'intensité est proportionnelle au carré : Er = (Z1 − Z2)²/(Z1 + Z2)².",
      reviewSkills: ["grandeurs.impedance"],
    },
    2: {
      id: "q5-er-et-inverse",
      label: "Confusion Er / Et",
      feedback:
        "4 Z1 Z2/(Z1 + Z2)² est le coefficient d'intensité de transmission Et, pas de réflexion. Er et Et se complètent : Er + Et = 1.",
      reviewSkills: ["grandeurs.impedance"],
    },
    3: {
      id: "q5-t-amplitude",
      label: "Coefficient d'amplitude pris pour l'intensité",
      feedback:
        "2 Z2/(Z1 + Z2) est le coefficient d'amplitude de transmission. Pour l'intensité réfléchie, il faut le carré du rapport d'impédances.",
      reviewSkills: ["grandeurs.impedance"],
    },
  },
  q6: {
    0: {
      id: "q6-db-lineaire-puissance",
      label: "Décibel lu comme une division linéaire",
      feedback:
        "Le décibel est logarithmique : −6 dB ne divise pas la puissance par 6. En amplitude, −6 dB correspond à un rapport 1/2 (20 log 0,5 ≈ −6).",
      reviewSkills: ["grandeurs.db"],
    },
    2: {
      id: "q6-db-amplitude-6",
      label: "−6 dB confondu avec ÷6",
      feedback:
        "ΔdB = 20 log(A2/A1) : −6 dB donne A2/A1 = 1/2. Le « 6 » du décibel n'est pas le diviseur de l'amplitude.",
      reviewSkills: ["grandeurs.db"],
    },
    3: {
      id: "q6-db-20",
      label: "Confusion −6 dB / −20 dB",
      feedback:
        "Diviser l'amplitude par 10 correspond à −20 dB. Pour −6 dB, l'amplitude est divisée par 2.",
      reviewSkills: ["grandeurs.db"],
    },
  },
  q7: {
    0: {
      id: "q7-snell-impedance",
      label: "Loi d'angles confondue avec l'impédance",
      feedback:
        "sin θ1/V1 = sin θ2/V2 relie angles et célérités : c'est la loi de Snell-Descartes. Le rapport d'impédance fait intervenir Z = ρC, pas des angles.",
      reviewSkills: ["snell.loi"],
    },
    1: {
      id: "q7-snell-fresnel",
      label: "Confusion Snell / zone de Fresnel",
      feedback:
        "La zone de Fresnel concerne le champ proche du faisceau. La relation sin θ/V est la loi de Snell-Descartes, qui gouverne la réfraction.",
      reviewSkills: ["snell.loi", "champs.fresnel"],
    },
    3: {
      id: "q7-snell-transmission",
      label: "Loi d'angles confondue avec un coefficient",
      feedback:
        "Un coefficient de transmission est un rapport d'amplitudes ou d'intensités. Ici, la relation entre sinus et célérités est la loi de Snell-Descartes.",
      reviewSkills: ["snell.loi", "grandeurs.impedance"],
    },
  },
  q8: {
    0: {
      id: "q8-ot-acier",
      label: "OT supposée absente des solides",
      feedback:
        "L'acier est un solide qui supporte le cisaillement : l'OT y existe et y est même le mode de travail des palpeurs d'angle.",
      reviewSkills: ["ondes.modes"],
    },
    1: {
      id: "q8-ot-plexi",
      label: "Plexiglas confondu avec un liquide",
      feedback:
        "Le plexiglas est un solide : l'OT y existe (célérité OT ≈ 1450 m/s dans le cahier). Ce sont les liquides et les gaz qui ne supportent pas le cisaillement.",
      reviewSkills: ["ondes.modes", "snell.loi"],
    },
    3: {
      id: "q8-ot-frequence",
      label: "Existence de l'OT liée à la fréquence",
      feedback:
        "L'existence de l'OT dépend du milieu (résistance au cisaillement), pas d'un seuil de fréquence : pas d'OT dans les liquides et les gaz.",
      reviewSkills: ["ondes.modes"],
    },
  },
  q9: {
    0: {
      id: "q9-critique-ot-dabord",
      label: "Ordre des angles critiques inversé",
      feedback:
        "L'OL est plus rapide que l'OT : elle atteint 90° la première. Le premier angle critique correspond à l'OL réfractée à 90°, le second à l'OT.",
      reviewSkills: ["snell.critiques"],
    },
    2: {
      id: "q9-critique-incidence-nulle",
      label: "Angle critique confondu avec l'incidence normale",
      feedback:
        "Un angle critique est l'incidence pour laquelle l'onde réfractée rase l'interface (90°), pas une incidence nulle.",
      reviewSkills: ["snell.critiques"],
    },
    3: {
      id: "q9-critique-impedance",
      label: "Angle critique confondu avec le match d'impédance",
      feedback:
        "L'égalité des impédances supprime l'écho d'interface ; elle ne définit pas un angle critique, qui est une affaire de célérités et de réfraction à 90°.",
      reviewSkills: ["snell.critiques", "grandeurs.impedance"],
    },
  },
  q10: {
    0: {
      id: "q10-angle-sabot",
      label: "Angle marqué confondu avec l'angle du sabot",
      feedback:
        "L'angle marqué est l'angle de l'OT réfractée dans l'acier. Le coin plexiglas d'un palpeur 45° est taillé à environ 36°, pas à 45°.",
      reviewSkills: ["snell.angle-marque"],
    },
    1: {
      id: "q10-angle-ol",
      label: "Angle marqué attribué à l'OL",
      feedback:
        "Les sabots 45°, 60°, 70° travaillent au-delà du premier angle critique plexi→acier : il n'y a pas d'OL volumique dans la pièce, l'angle marqué est celui de l'OT.",
      reviewSkills: ["snell.angle-marque", "snell.critiques"],
    },
    3: {
      id: "q10-angle-eau",
      label: "Angle marqué rapporté à l'eau",
      feedback:
        "L'angle marqué se lit dans l'acier, pour l'OT réfractée. Il ne décrit ni l'incidence dans l'eau ni la taille du sabot.",
      reviewSkills: ["snell.angle-marque"],
    },
  },
  q11: {
    0: {
      id: "q11-fresnel-monotone",
      label: "Champ proche confondu avec le champ lointain",
      feedback:
        "La décroissance monotone de la pression est le comportement du champ lointain (Fraunhofer). Dans le champ proche, les interférences font fluctuer fortement la pression sur l'axe.",
      reviewSkills: ["champs.fresnel"],
    },
    1: {
      id: "q11-fresnel-nulle",
      label: "Fluctuations confondues avec une pression nulle",
      feedback:
        "La pression dans le champ proche n'est pas nulle : elle oscille entre maxima et minima à cause des interférences des ondelettes issues de la face du palpeur.",
      reviewSkills: ["champs.fresnel"],
    },
    3: {
      id: "q11-fresnel-moins6",
      label: "Seuil −6 dB appliqué au champ proche",
      feedback:
        "Le −6 dB décrit des seuils de divergence ou de dimensionnement, pas la pression dans le champ proche, qui fluctue fortement.",
      reviewSkills: ["champs.fresnel", "champs.divergence"],
    },
  },
  q12: {
    0: {
      id: "q12-n0-inverse",
      label: "Sens de variation de N₀ inversé",
      feedback:
        "N₀ = D²/4λ est proportionnel à D² : si D diminue, le champ proche raccourcit (et la divergence augmente).",
      reviewSkills: ["champs.fresnel"],
    },
    2: {
      id: "q12-n0-constant",
      label: "N₀ supposé indépendant de D",
      feedback:
        "D intervient au carré dans N₀ = D²/4λ : changer le diamètre change directement la longueur du champ proche.",
      reviewSkills: ["champs.fresnel"],
    },
    3: {
      id: "q12-n0-infini",
      label: "Petit palpeur confondu avec un champ infini",
      feedback: "Un petit diamètre donne un champ proche court, pas infini : N₀ diminue avec D².",
      reviewSkills: ["champs.fresnel"],
    },
  },
  q13: {
    0: {
      id: "q13-k-moins6",
      label: "Confusion K −6 dB / premier zéro",
      feedback:
        "K = 0,51 correspond au seuil −6 dB. Le premier zéro de divergence du piston circulaire est K = 1,22.",
      reviewSkills: ["champs.divergence"],
    },
    1: {
      id: "q13-k-moins20",
      label: "Confusion K −20 dB / premier zéro",
      feedback:
        "K = 0,87 correspond au seuil −20 dB. Le premier zéro (divergence totale) est K = 1,22.",
      reviewSkills: ["champs.divergence"],
    },
    3: {
      id: "q13-k-2",
      label: "Valeur de K inventée",
      feedback:
        "Les K à connaître sont 1,22 (premier zéro), 0,51 (−6 dB) et 0,87 (−20 dB). K = 2,00 ne correspond à aucun de ces seuils.",
      reviewSkills: ["champs.divergence"],
    },
  },
  q14: {
    0: {
      id: "q14-skip-parcours",
      label: "Distance surface confondue avec le parcours",
      feedback:
        "t/sin θ n'est pas la distance le long de la surface. Le ½ skip vaut t·tan θ ; le parcours sonore jusqu'à la face opposée vaut t/cos θ.",
      reviewSkills: ["geometrie.skip", "geometrie.profondeur"],
    },
    2: {
      id: "q14-skip-cos",
      label: "Mauvaise fonction trigonométrique",
      feedback:
        "La distance surface du ½ skip est t·tan θ. Le cosinus sert à convertir le parcours en profondeur : d = P·cos θ.",
      reviewSkills: ["geometrie.skip", "geometrie.profondeur"],
    },
    3: {
      id: "q14-skip-complet",
      label: "Confusion ½ skip / skip complet",
      feedback:
        "Le skip complet (un V entier) vaut 2t·tan θ. Le ½ skip, qui touche la face opposée, vaut t·tan θ.",
      reviewSkills: ["geometrie.skip"],
    },
  },
  q15: {
    0: {
      id: "q15-profondeur-sin",
      label: "Confusion profondeur / distance projetée",
      feedback:
        "P·sin θ donne la distance projetée le long de la surface (s). La profondeur est d = P·cos θ, avant le ½ skip.",
      reviewSkills: ["geometrie.profondeur"],
    },
    1: {
      id: "q15-profondeur-tan",
      label: "Tangente utilisée hors skip",
      feedback:
        "La tangente sert aux distances de skip (t·tan θ). À partir du parcours P, la profondeur est P·cos θ.",
      reviewSkills: ["geometrie.profondeur", "geometrie.skip"],
    },
    3: {
      id: "q15-profondeur-inverse",
      label: "Rapport trigonométrique inversé",
      feedback:
        "P/cos θ allongerait le parcours au lieu de le projeter : la profondeur est la projection verticale, d = P·cos θ.",
      reviewSkills: ["geometrie.profondeur"],
    },
  },
  q16: {
    0: {
      id: "q16-v1-25",
      label: "Rayon V2 pris pour la V1",
      feedback:
        "25 mm est un rayon associé à la cale V2. Sur la V1, le point d'émergence se mesure sur le quart de rond R = 100 mm : PE = 100 − L.",
      reviewSkills: ["etalonnage.v1"],
    },
    1: {
      id: "q16-v1-50",
      label: "Rayon V2 pris pour la V1",
      feedback:
        "50 mm relève de la V2 (ou du trou Ø 50 mm de la V1, qui sert à l'angle). Le PE se mesure sur le rayon de 100 mm.",
      reviewSkills: ["etalonnage.v1"],
    },
    3: {
      id: "q16-v1-300",
      label: "Rayon V1 surestimé",
      feedback:
        "Le quart de rond de la V1 fait R = 100 mm. C'est sur ce rayon que l'on maximise l'écho pour mesurer le point d'émergence.",
      reviewSkills: ["etalonnage.v1"],
    },
  },
  q17: {
    0: {
      id: "q17-tolerance-05",
      label: "Tolérance d'exemple prise pour une règle universelle",
      feedback:
        "Aucune tolérance d'angle n'est universelle : celle à appliquer est fixée par la norme ou la procédure applicable au contrôle.",
      reviewSkills: ["etalonnage.verifs"],
    },
    2: {
      id: "q17-tolerance-5",
      label: "Tolérance universelle inventée",
      feedback:
        "± 5° n'est pas une tolérance d'angle universelle. La tolérance se lit dans le référentiel applicable, pas dans un exemple de formation.",
      reviewSkills: ["etalonnage.verifs"],
    },
    3: {
      id: "q17-tolerance-10",
      label: "Tolérance universelle inventée",
      feedback:
        "± 10° ne correspond à aucune règle générale : la tolérance d'angle dépend de la norme ou de la procédure applicable.",
      reviewSkills: ["etalonnage.verifs"],
    },
  },
  q18: {
    0: {
      id: "q18-sb-addition",
      label: "Gains en dB additionnés au lieu d'être comparés",
      feedback:
        "Dans la convention de l'exercice, l'écart se calcule par différence : ΔG = G1 − G2, avec G1 pour le signal et G2 pour le bruit amené à la même hauteur.",
      reviewSkills: ["etalonnage.sb"],
    },
    1: {
      id: "q18-sb-rapport",
      label: "Gains en dB divisés",
      feedback:
        "Des gains déjà exprimés en dB se comparent par soustraction, pas par division : ΔG = G1 − G2 dans la convention de l'exercice.",
      reviewSkills: ["etalonnage.sb"],
    },
    3: {
      id: "q18-sb-20log",
      label: "20 log appliqué à des gains déjà en dB",
      feedback:
        "20 log sert à convertir un rapport d'amplitudes en dB. Ici G1 et G2 sont déjà des gains en dB : l'écart est G1 − G2.",
      reviewSkills: ["etalonnage.sb", "grandeurs.db"],
    },
  },
  q19: {
    0: {
      id: "q19-avg-longueur-vraie",
      label: "Diamètre équivalent confondu avec la taille vraie",
      feedback:
        "L'AVG estime un diamètre équivalent de trou à fond plat : la taille d'un réflecteur plan qui donnerait le même écho, pas la géométrie réelle du défaut.",
      reviewSkills: ["avg.principe"],
    },
    2: {
      id: "q19-avg-angle",
      label: "AVG confondue avec une vérification d'angle",
      feedback:
        "L'angle du palpeur se vérifie sur cale (V1). L'AVG sert à estimer une taille équivalente à partir de l'amplitude et de la distance.",
      reviewSkills: ["avg.principe", "etalonnage.v1"],
    },
    3: {
      id: "q19-avg-rugosite",
      label: "AVG confondue avec un état de surface",
      feedback:
        "La rugosité influence le couplage et peut appeler une correction de transfert, mais l'AVG estime un diamètre équivalent de TFP.",
      reviewSkills: ["avg.principe"],
    },
  },
  q20: {
    1: {
      id: "q20-tcg-onde",
      label: "TCG pris pour un mode d'onde",
      feedback:
        "Le TCG (Time Corrected Gain) est une correction de gain en fonction du temps, pas un mode d'onde.",
      reviewSkills: ["avg.dac-tcg"],
    },
    2: {
      id: "q20-tcg-ot",
      label: "Sigle TCG mal interprété",
      feedback:
        "TCG signifie Time Corrected Gain : l'appareil augmente le gain avec le temps de vol pour compenser la perte d'amplitude avec la distance.",
      reviewSkills: ["avg.dac-tcg"],
    },
    3: {
      id: "q20-tcg-bloc",
      label: "TCG confondu avec un bloc étalon",
      feedback:
        "Le TCG est une fonction de l'appareil (correction de gain temporelle), pas un bloc étalon. Les blocs relèvent de l'étalonnage.",
      reviewSkills: ["avg.dac-tcg", "etalonnage.v1"],
    },
  },
  q21: {
    0: {
      id: "q21-moins6-taille-vraie",
      label: "−6 dB appliquée hors de son domaine",
      feedback:
        "La méthode −6 dB dimensionne les réflecteurs plus grands que le faisceau. Sur un défaut plus petit que le faisceau, elle surestime : on mesure surtout le faisceau.",
      reviewSkills: ["avg.dimensionnement"],
    },
    1: {
      id: "q21-moins6-sous-estime",
      label: "Sens de l'erreur −6 dB inversé",
      feedback:
        "Sur un petit défaut, la chute de −6 dB survient quand le faisceau quitte le réflecteur : la largeur mesurée est celle du faisceau, donc une surestimation.",
      reviewSkills: ["avg.dimensionnement", "champs.divergence"],
    },
    3: {
      id: "q21-moins6-ot",
      label: "−6 dB réservée à tort aux OT",
      feedback:
        "Le dimensionnement −6 dB n'est pas réservé aux OT : sa limite est la taille du réflecteur par rapport au faisceau, quel que soit le mode.",
      reviewSkills: ["avg.dimensionnement"],
    },
  },
  q22: {
    0: {
      id: "q22-flocons-surface",
      label: "Flocons pris pour des défauts de surface",
      feedback:
        "Les flocons sont des discontinuités internes liées à l'hydrogène, dans la masse. Les indications de surface relèvent plutôt des tapures.",
      reviewSkills: ["forge.defauts"],
    },
    2: {
      id: "q22-flocons-retassure",
      label: "Confusion flocons / retassures",
      feedback:
        "La retassure vient du retrait à la solidification du lingot. Les flocons sont des décohésions internes associées à l'hydrogène, pouvant apparaître après un délai.",
      reviewSkills: ["forge.defauts"],
    },
    3: {
      id: "q22-flocons-trempe",
      label: "Flocons limités à la trempe",
      feedback:
        "Les flocons peuvent être détectés après un délai de refroidissement, liés à l'hydrogène : ils ne se limitent pas à l'instant de la trempe.",
      reviewSkills: ["forge.defauts"],
    },
  },
  q23: {
    0: {
      id: "q23-iso-10228",
      label: "EN 10228-3 prise pour une ISO",
      feedback:
        "Le contrôle US des pièces forgées ferritiques relève de la NF EN 10228-3 : ce n'est pas une norme ISO.",
      reviewSkills: ["forge.norme"],
    },
    2: {
      id: "q23-10160-forge",
      label: "Norme des plats appliquée à la forge",
      feedback:
        "NF EN 10160 concerne les produits plats en acier. Pour les pièces forgées ferritiques/martensitiques, c'est NF EN 10228-3.",
      reviewSkills: ["forge.norme"],
    },
    3: {
      id: "q23-9712-forge",
      label: "Norme du personnel prise pour une norme produit",
      feedback:
        "ISO 9712 concerne la certification du personnel CND, pas le contrôle des pièces forgées, qui relève de NF EN 10228-3.",
      reviewSkills: ["forge.norme"],
    },
  },
  q24: {
    0: {
      id: "q24-angle-sec",
      label: "Palpeur d'angle sec sur surface rugueuse",
      feedback:
        "Sur un brut de forge rugueux, un palpeur sec couple mal. Une membrane souple épouse la surface et un couplant adapté améliore le transfert acoustique.",
      reviewSkills: ["forge.norme", "grandeurs.impedance"],
    },
    2: {
      id: "q24-immersion-sans-couplant",
      label: "Immersion sans couplant",
      feedback:
        "En immersion, l'eau est le couplant : « immergé sans couplant » est contradictoire. Sur brut de forge, la membrane souple avec couplant adapté est l'approche du cahier.",
      reviewSkills: ["forge.norme"],
    },
    3: {
      id: "q24-frequence-grain",
      label: "Fréquence choisie sans tenir compte du grain",
      feedback:
        "Monter la fréquence aggrave le scattering sur les gros grains. La fréquence se choisit selon le grain, l'état de surface, l'atténuation et la procédure.",
      reviewSkills: ["forge.norme", "ondes.diffusion"],
    },
  },
  q25: {
    0: {
      id: "q25-criteres-appreciation",
      label: "Critères laissés à l'opérateur N1",
      feedback:
        "Le niveau 2 décide et écrit les critères ; le niveau 1 exécute. Laisser l'acceptation à l'appréciation de l'opérateur casse la logique de la FIT.",
      reviewSkills: ["fit.criteres"],
    },
    2: {
      id: "q25-criteres-photo",
      label: "Photo prise pour un critère",
      feedback:
        "Une photo documente, elle ne sanctionne pas : les critères d'acceptation doivent être chiffrés ou renvoyés explicitement au sujet/code applicable.",
      reviewSkills: ["fit.criteres"],
    },
    3: {
      id: "q25-criteres-n3",
      label: "Critères renvoyés au seul niveau 3",
      feedback:
        "Dans une FIT, le niveau 2 rédige l'instruction et y inscrit les critères applicables : ils ne relèvent pas uniquement du niveau 3.",
      reviewSkills: ["fit.criteres"],
    },
  },
  q26: {
    0: {
      id: "q26-balayage-0-500",
      label: "Valeurs d'exemple prises pour des règles",
      feedback:
        "Aucun couple recouvrement/vitesse n'est universel : la FIT doit fixer ces paramètres selon la norme, le produit et le sujet.",
      reviewSkills: ["fit.parametres"],
    },
    2: {
      id: "q26-balayage-50-10",
      label: "Valeurs d'exemple prises pour des règles",
      feedback:
        "« Toujours 50 % et 10 mm/s » transforme un exemple en règle. Recouvrement et vitesse se définissent explicitement dans la procédure applicable.",
      reviewSkills: ["fit.parametres"],
    },
    3: {
      id: "q26-balayage-100-1ms",
      label: "Valeurs d'exemple prises pour des règles",
      feedback:
        "100 % et 1 m/s ne sont pas des valeurs universelles de balayage : la FIT fixe recouvrement et vitesse selon le référentiel et le produit.",
      reviewSkills: ["fit.parametres"],
    },
  },
  q27: {
    0: {
      id: "q27-acier-air-transmission",
      label: "Désaccord d'impédance sous-estimé",
      feedback:
        "Z_air ≈ 0 : le désaccord acier/air est maximal, la réflexion est quasi totale. C'est pour cela qu'un défaut débouchant fait chuter l'écho de fond.",
      reviewSkills: ["grandeurs.impedance"],
    },
    2: {
      id: "q27-acier-air-ot",
      label: "OT transmise dans l'air",
      feedback:
        "L'air ne supporte pas le cisaillement : aucune OT ne s'y transmet. À l'interface acier/air, la réflexion est quasi totale.",
      reviewSkills: ["grandeurs.impedance", "ondes.modes"],
    },
    3: {
      id: "q27-acier-air-echo",
      label: "Réflexion totale confondue avec absence d'écho",
      feedback:
        "Une réflexion quasi totale produit au contraire un écho maximal à l'interface : c'est l'énergie transmise derrière qui devient quasi nulle.",
      reviewSkills: ["grandeurs.impedance"],
    },
  },
  q28: {
    0: {
      id: "q28-lamb-volumiques",
      label: "Modes guidés pris pour des ondes volumiques",
      feedback:
        "Les ondes de Lamb sont des modes guidés par une plaque ou une paroi, pas des ondes volumiques de pièces massives.",
      reviewSkills: ["ondes.surface-guidees"],
    },
    2: {
      id: "q28-lamb-critique",
      label: "Lamb confondues avec l'au-delà du 2e critique",
      feedback:
        "Au-delà du 2e angle critique, l'OT volumique ne se réfracte plus ; cela ne crée pas automatiquement des modes de Lamb, qui sont guidés par la géométrie de la paroi.",
      reviewSkills: ["ondes.surface-guidees", "snell.critiques"],
    },
    3: {
      id: "q28-lamb-rayleigh",
      label: "Confusion Lamb / Rayleigh",
      feedback:
        "Rayleigh est une onde de surface d'un milieu semi-infini ; Lamb désigne des modes guidés de plaque (S0, A0…), dont le comportement dépend de f × épaisseur.",
      reviewSkills: ["ondes.surface-guidees"],
    },
  },
};

export function getMisconception(
  questionId: string,
  choiceIndex: number,
): Misconception | undefined {
  return MISCONCEPTIONS[questionId]?.[choiceIndex];
}

/** Toutes les erreurs identifiées pour une question (propositions fausses). */
export function misconceptionsOf(questionId: string): Misconception[] {
  return Object.values(MISCONCEPTIONS[questionId] ?? {});
}
