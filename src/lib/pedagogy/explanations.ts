/**
 * Explications à trois niveaux par chapitre.
 *
 * Chaque chapitre expose sa notion centrale en trois lectures :
 *   beginner     — comprendre simplement (vocabulaire, image mentale)
 *   intermediate — comprendre physiquement (mécanisme)
 *   advanced     — approche technique (formules et pièges du cahier)
 * Les textes sont rédigés à partir des contenus existants de src/content/*.tsx.
 */

export type ExplanationLevel = "beginner" | "intermediate" | "advanced";

export const LEVEL_LABELS: Record<ExplanationLevel, string> = {
  beginner: "Débutant",
  intermediate: "Intermédiaire",
  advanced: "Avancé",
};

export type ChapterExplanation = {
  chapter: string;
  notion: string;
  explanations: Record<ExplanationLevel, string>;
  objectives: string[];
  commonErrors: string[];
};

export const CHAPTER_EXPLANATIONS: ChapterExplanation[] = [
  {
    chapter: "ondes",
    notion: "Les modes de propagation OL, OT, Rayleigh et Lamb",
    explanations: {
      beginner:
        "Une onde ultrasonore est une vibration qui traverse la pièce. Selon la façon dont les particules bougent, on distingue l'onde longitudinale (OL, va-et-vient dans le sens de propagation), l'onde transversale (OT, déplacement perpendiculaire), l'onde de surface de Rayleigh qui reste près de la surface, et les modes de Lamb guidés dans les plaques. L'OL est la plus rapide, l'OT est plus lente, Rayleigh encore plus lente.",
      intermediate:
        "L'OL, ou onde de compression, déplace les particules parallèlement à la propagation ; l'OT, onde de cisaillement, les déplace perpendiculairement. Dans l'acier, les célérités du cahier sont d'environ 5920 m/s pour l'OL et 3230 m/s pour l'OT. L'OT ne peut pas exister dans les liquides et les gaz, qui ne supportent pas le cisaillement. À fréquence égale, la longueur d'onde λ = C/f est donc la plus grande pour l'OL et la plus petite pour Rayleigh. Dans les matériaux à gros grains, la λ plus grande de l'OL limite la diffusion (scattering).",
      advanced:
        "À une interface en incidence oblique, une onde se partage entre réflexion et réfraction, avec conversion de mode OL ↔ OT possible : c'est ce que calcule la loi de Snell-Descartes. Les modes de Lamb sont guidés par une plaque ou une paroi ; leur comportement dépend du mode (S0, A0…) et du produit fréquence × épaisseur, sans seuil d'épaisseur universel. Rayleigh combine localement OL et OT avec un mouvement elliptique et une pénétration de l'ordre de 1 λ. En contrôle, un grain grossier fait s'effondrer l'écho de fond par scattering, parfois sans indication de défaut.",
    },
    objectives: [
      "Distinguer OL, OT, Rayleigh et Lamb par le mouvement des particules",
      "Ordonner les célérités et en déduire l'ordre des longueurs d'onde",
      "Savoir pourquoi l'OT n'existe pas dans les liquides et les gaz",
      "Relier gros grains, scattering et choix du mode",
    ],
    commonErrors: [
      "Attribuer le mouvement elliptique à l'OT dans le volume",
      "Croire que λ est la même pour tous les modes à fréquence égale",
      "Choisir l'OT pour « mieux passer » dans les gros grains",
    ],
  },
  {
    chapter: "grandeurs",
    notion: "Longueur d'onde, impédance et décibels",
    explanations: {
      beginner:
        "Trois outils de calcul commandent presque tout le cahier. La longueur d'onde λ dit la taille des « vagues » dans le matériau. L'impédance Z dit comment un milieu résiste au passage de l'onde : quand deux milieux ont la même impédance, l'onde passe sans écho à l'interface. Le décibel compare des amplitudes : −6 dB, c'est une amplitude divisée par 2.",
      intermediate:
        "λ = C/f : à célérité fixée, monter la fréquence raccourcit λ, ce qui améliore la résolution mais augmente l'atténuation. L'impédance acoustique vaut Z = ρ × C ; ce qui commande la réflexion, c'est le désaccord |Z1 − Z2|, pas la valeur absolue de Z. Si Z1 = Z2, la transmission est totale ; à l'interface acier/air (Z_air ≈ 0), la réflexion est quasi totale, d'où la chute de l'écho de fond derrière un défaut débouchant.",
      advanced:
        "En incidence normale, le coefficient d'amplitude réfléchi est r = (Z2 − Z1)/(Z2 + Z1) : négatif (inversion de phase) quand Z2 < Z1, comme acier → air. Les intensités sont au carré : Er = (Z1 − Z2)²/(Z1 + Z2)² et Et = 4 Z1 Z2/(Z1 + Z2)², avec Er + Et = 1. Pour les décibels, ΔdB = 20 log(A2/A1) : −6 dB ⇒ amplitude ÷ 2, −20 dB ⇒ amplitude ÷ 10. L'épaisseur du piézo en résonance fondamentale vaut e = λ/2, soit f = C/(2e).",
    },
    objectives: [
      "Calculer λ = C/f et l'épaisseur de résonance e = λ/2",
      "Distinguer coefficients d'amplitude et d'intensité",
      "Prévoir réflexion/transmission selon le désaccord d'impédance",
      "Convertir des écarts en dB en rapports d'amplitude",
    ],
    commonErrors: [
      "Croire qu'une grande impédance « laisse mieux passer » les ondes",
      "Oublier le carré dans le coefficient d'intensité",
      "Lire −6 dB comme une division par 6",
    ],
  },
  {
    chapter: "snell",
    notion: "Réfraction et angles critiques",
    explanations: {
      beginner:
        "Quand une onde change de milieu en biais, elle change de direction : c'est la réfraction. La loi de Snell-Descartes dit de combien elle dévie. Comme l'OL va plus vite que l'OT, elle dévie davantage et finit par raser l'interface la première : c'est le premier angle critique. L'angle écrit sur un palpeur (45°, 60°, 70°) est l'angle de l'OT dans l'acier, pas l'angle du sabot en plexiglas.",
      intermediate:
        "La loi s'écrit sin θ1/V1 = sin θ2/V2 et s'applique séparément à l'OL et à l'OT : une même incidence produit deux angles réfractés distincts, l'OL toujours plus ouvert. Si sin θ1 × V2/V1 dépasse 1, l'onde correspondante ne se réfracte plus : elle rase l'interface. L'OL atteint 90° au premier angle critique ; entre les deux angles critiques, seule l'OT volumique est réfractée, ce qui est le régime de travail des palpeurs d'angle.",
      advanced:
        "Eau → acier avec les célérités du cahier (1480 / 5950 / 3200 m/s) : θc1 = arcsin(1480/5950) ≈ 14,4° et θc2 = arcsin(1480/3200) ≈ 27,6°. Pour plexiglas → acier, le tableau du cahier donne environ 26,8° et 56,1°. L'angle du coin se calcule à l'envers : pour un palpeur 45°, θ_plexi = arcsin(sin 45° × 2680/3230) ≈ 36°. Au-delà du second critique, l'OT volumique ne se réfracte plus ; des composantes de surface peuvent exister selon la configuration, sans règle catégorique.",
    },
    objectives: [
      "Appliquer sin θ1/V1 = sin θ2/V2 à l'OL et à l'OT",
      "Identifier le premier et le second angle critique",
      "Expliquer pourquoi l'OL rase avant l'OT",
      "Interpréter l'angle marqué d'un palpeur",
    ],
    commonErrors: [
      "Inverser l'ordre des deux angles critiques",
      "Prendre l'angle marqué pour l'angle du sabot",
      "Attribuer l'angle marqué à l'OL réfractée",
    ],
  },
  {
    chapter: "champs",
    notion: "Champ proche, champ lointain et divergence",
    explanations: {
      beginner:
        "Juste devant le palpeur, le faisceau n'est pas encore « rangé » : la pression monte et descend fortement, c'est le champ proche. Plus loin, le faisceau s'élargit régulièrement et la pression diminue tranquillement : c'est le champ lointain. Un petit palpeur donne un champ proche court mais un faisceau plus divergent.",
      intermediate:
        "Dans le champ proche (zone de Fresnel), les ondelettes issues de la face du palpeur interfèrent : la pression sur l'axe oscille, avec un dernier maximum à N₀. Sa longueur vaut N₀ = D²/4λ : elle croît avec le carré du diamètre et raccourcit quand D diminue. Dans le champ lointain (Fraunhofer), la pression décroît environ en 1/r et le faisceau diverge d'autant plus que λ/D est grand.",
      advanced:
        "La formule exacte du champ proche est N = (D² − λ²)/(4λ), l'approximation D²/4λ suffisant dès que D ≫ λ. Exemple du cahier : palpeur Ø 20 mm, 2 MHz, acier 5920 m/s → λ = 2,96 mm et N₀ = 33,8 mm. La divergence suit sin Θ = K·λ/D avec K = 1,22 pour le premier zéro, 0,51 à −6 dB et 0,87 à −20 dB. La zone de sensibilité autour de N₀ (pression au-dessus de −6 dB du maximum) s'étend approximativement de (2/3)N₀ à 2N₀ — approximation pédagogique, pas une définition normative de zone focale.",
    },
    objectives: [
      "Décrire le comportement de la pression en champ proche et lointain",
      "Calculer N₀ = D²/4λ et son sens de variation",
      "Associer les K 1,22 / 0,51 / 0,87 à leurs seuils",
      "Relier divergence, D et fréquence",
    ],
    commonErrors: [
      "Décrire le champ proche comme une décroissance monotone",
      "Confondre K = 0,51 (−6 dB) et K = 1,22 (premier zéro)",
      "Croire qu'un petit palpeur allonge le champ proche",
    ],
  },
  {
    chapter: "geometrie",
    notion: "Skip, parcours et profondeur en palpeur d'angle",
    explanations: {
      beginner:
        "Avec un palpeur d'angle, le faisceau traverse la tôle en diagonale et rebondit sur la face opposée, comme un V. La distance au sol pour toucher la face opposée s'appelle le ½ skip ; le V complet, le skip. Pour placer un défaut, on convertit le parcours lu sur l'écran en profondeur et en distance le long de la surface, mesurée depuis le point d'émergence du faisceau.",
      intermediate:
        "Sur une tôle d'épaisseur t, ½ skip = t·tan θ et skip = 2t·tan θ. Avant le ½ skip, un écho au parcours P se place par d = P·cos θ (profondeur) et s = P·sin θ (distance projetée depuis le point d'émergence, pas depuis le talon du sabot). Plus l'angle est ouvert, plus il faut de place devant le cordon et plus le parcours est long.",
      advanced:
        "Après le ½ skip, le faisceau a rebondi : la profondeur se « replie », d = 2t − P·cos θ entre ½ skip et skip. Exemple du cahier : t = 20 mm, θ = 45° → ½ skip = 20 mm, P_½ = 28,3 mm ; à 70°, ½ skip = 54,9 mm et P_½ = 58,5 mm. Un écho « profond » sur l'A-scan peut donc être un rebond : toujours convertir P → (s, d) avec l'épaisseur et croiser avec un second angle ou l'autre face si elle est accessible.",
    },
    objectives: [
      "Calculer ½ skip et skip pour une épaisseur et un angle donnés",
      "Convertir un parcours P en profondeur et distance projetée",
      "Appliquer le repli de profondeur après le ½ skip",
      "Mesurer les distances depuis le point d'émergence",
    ],
    commonErrors: [
      "Confondre ½ skip (t·tan θ) et skip complet (2t·tan θ)",
      "Prendre P·sin θ pour la profondeur",
      "Oublier le repli après le ½ skip et surestimer la profondeur",
    ],
  },
  {
    chapter: "etalonnage",
    notion: "Étalonnage sur cales V1/V2 et vérifications",
    explanations: {
      beginner:
        "Avant de contrôler, on règle l'appareil sur des cales de référence dont on connaît la géométrie. La cale V1 sert notamment à régler la base de temps et à mesurer le point d'émergence — l'endroit exact où le faisceau sort du sabot. On vérifie aussi l'angle réel du palpeur et le rapport entre le signal utile et le bruit de fond.",
      intermediate:
        "Sur la V1, le quart de rond fait R = 100 mm : en maximisant l'écho, on lit la distance L au réglet et le point d'émergence vaut PE = 100 − L. Le trou Ø 50 mm permet de contrôler l'angle de réfraction. Pour le rapport signal/bruit, on note le gain G1 qui amène l'écho de référence à la hauteur choisie, puis le gain G2 qui amène le bruit à la même hauteur : dans la convention du cahier, ΔG = G1 − G2.",
      advanced:
        "La caractérisation de l'équipement complet relève de NF EN ISO 22232-3:2020 ; le bloc n°1 est spécifié par ISO 2400 et le n°2 par ISO 7963:2022 — toujours vérifier l'édition exigée par le sujet ou la procédure. Exemple du cahier : L = 91 mm, PE = 16 mm → tan α = (91 + 16 − 35)/70 ≈ 1,029, soit α ≈ 45,8°, comparé à la tolérance de la procédure applicable (l'exemple pédagogique utilise ± 2°). Les valeurs de linéarité et les tolérances d'exemple ne doivent jamais être mémorisées comme des tolérances universelles. Une correction de transfert ajuste le gain si le matériau contrôlé diffère du bloc de référence.",
    },
    objectives: [
      "Mesurer le point d'émergence sur la V1 (PE = 100 − L)",
      "Vérifier l'angle réel et appliquer la tolérance du référentiel",
      "Calculer l'écart signal/bruit ΔG = G1 − G2 dans la convention du cahier",
      "Citer les référentiels d'étalonnage et leurs éditions à vérifier",
    ],
    commonErrors: [
      "Mesurer le PE sur un rayon de 25 ou 50 mm (V2) au lieu de 100 mm",
      "Mémoriser une tolérance d'angle universelle",
      "Appliquer 20 log à des gains déjà exprimés en dB",
    ],
  },
  {
    chapter: "avg",
    notion: "AVG, DAC, TCG et dimensionnement",
    explanations: {
      beginner:
        "Un écho ne dit pas directement la taille d'un défaut : un petit défaut proche peut donner le même écho qu'un plus gros éloigné. La méthode AVG compare l'écho du défaut aux courbes du palpeur pour estimer la taille d'un trou à fond plat qui donnerait le même écho : un diamètre équivalent, pas la vraie géométrie. La DAC et le TCG corrigent l'effet de la distance pour comparer les échos à armes égales.",
      intermediate:
        "L'AVG (DGS) utilise la distance réduite D = PS/N, rapport du parcours au champ proche, et des courbes propres au palpeur. La DAC relève l'écho d'un même réflecteur à plusieurs profondeurs pour tracer une courbe amplitude-distance ; le TCG obtient le même effet par une correction électronique du gain en fonction du temps. Pour les réflecteurs plus grands que le faisceau, on dimensionne par balayage : positions où l'écho chute de −6 dB (demi-amplitude) ou de −20 dB (A/10).",
      advanced:
        "Exemple du cahier : palpeur Ø 10 mm, 4 MHz → N = 16,9 mm ; EF à 100 mm (D_EF ≈ 6), écho défaut à 59 mm (D_ED ≈ 3,5), +13 dB de lecture → lecture AVG à 24 dB, G ≈ 0,7, soit Φ_éq = 0,7 × 10 = 7 mm de TFP équivalent. Φ_éq n'est pas la taille vraie : un crique débouchant et une soufflure peuvent partager le même Φ_éq. Sur un défaut plus petit que le faisceau, la méthode −6 dB surestime car elle mesure surtout la largeur du faisceau ; c'est pour cela qu'AVG et DAC existent. Sur pièce réelle, une correction de transfert s'ajoute souvent.",
    },
    objectives: [
      "Expliquer ce qu'est un diamètre équivalent de TFP",
      "Distinguer AVG, DAC et TCG",
      "Choisir entre amplitude (AVG/DAC) et balayage (−6 dB / −20 dB)",
      "Savoir pourquoi −6 dB surestime les petits défauts",
    ],
    commonErrors: [
      "Présenter Φ_éq comme la longueur vraie du défaut",
      "Confondre DAC (courbe mesurée) et TCG (correction électronique)",
      "Appliquer −6 dB à un défaut plus petit que le faisceau",
    ],
  },
  {
    chapter: "forge",
    notion: "Contrôle des pièces forgées et défauts associés",
    explanations: {
      beginner:
        "Les pièces forgées ont leurs défauts typiques : les retassures, restes du retrait du lingot souvent côté tête ; les tapures, fentes de surface liées au refroidissement ; et les flocons, petites discontinuités internes liées à l'hydrogène qui peuvent apparaître après un délai. La surface brute de forge est rugueuse : le couplage demande une membrane souple et un couplant adapté.",
      intermediate:
        "Le contrôle US des pièces forgées ferritiques/martensitiques relève de NF EN 10228-3 (l'austénitique a sa propre partie, EN 10228-4). Les discontinuités s'orientent en général dans le sens du fibrage : un palpeur droit voit mal un crique parallèle au faisceau, il faut penser l'incidence. La retassure donne une forte amplitude avec chute nette de l'écho de fond ; la tapure est une indication de surface ; les flocons sont des réflecteurs internes nombreux et diffus.",
      advanced:
        "L'EN 10228-3 distingue 4 types de pièces selon la forme et le mode de production (1 à 3 simples, 4 complexes), les classes de qualité et d'enregistrement étant définies séparément. La finition de surface requise est liée à la classe selon le tableau de la norme ; aucune valeur unique ne doit être mémorisée comme limite universelle. En pratique : palpeurs droits d'abord sur les sections accessibles, angles si le fibrage ou la géométrie l'exigent ; idéalement contrôler après normalisation et usinage pour limiter le scattering. Les flocons relèvent de la maîtrise de l'élaboration et des traitements, pas d'un simple reforgeage.",
    },
    objectives: [
      "Distinguer retassures, tapures et flocons",
      "Citer le référentiel EN 10228-3 et son périmètre",
      "Adapter couplage et fréquence à l'état de surface et au grain",
      "Tenir compte du fibrage dans le choix des incidences",
    ],
    commonErrors: [
      "Présenter les flocons comme des défauts de surface",
      "Citer « NF EN ISO 10228-3 » ou NF EN 10160 pour la forge",
      "Choisir une fréquence élevée sans tenir compte du grain",
    ],
  },
  {
    chapter: "fit",
    notion: "Rédiger une FIT qu'un niveau 1 peut exécuter sans décider",
    explanations: {
      beginner:
        "Une FIT (Fiche d'Instruction de Travail) est le mode d'emploi écrit du contrôle : matériel, réglages, balayage, seuils et critères d'acceptation. Le niveau 2 la rédige pour un niveau 1 : tout ce que l'opérateur ne peut pas décider seul doit être écrit, en valeurs chiffrées. Une FIT complète se termine par une sanction claire : accepté ou rebut.",
      intermediate:
        "La FIT fixe explicitement les paramètres de balayage — recouvrement et vitesse — selon la norme, le produit et le sujet : aucune valeur d'exemple ne vaut règle universelle. Les critères d'acceptation sont chiffrés ou renvoyés explicitement au sujet/code applicable, jamais laissés à l'appréciation de l'opérateur. Le rapport contient au minimum le numéro de pièce, les cotes, la date, le nom et le niveau du contrôleur, le type et le numéro d'appareil et de palpeur, la cartographie et la sanction.",
      advanced:
        "L'exemple du cahier est une instruction de contrôle manuel à 100 % d'une plaque selon NF EN 10160 (édition publiée 1999 pour les produits plats 6 à 200 mm ; vérifier le référentiel contractuel). La structure suit : personnel (opérateur au minimum niveau 1 selon NF EN ISO 9712), matériel vérifié, préparation de surface, réglages sur bloc V1 selon la procédure et l'ISO 22232-3:2020, CAD sur cale à gradins, balayage 100 % aux paramètres définis, délimitation des indications selon les seuils du sujet, cartographie avec repère d'axes et échelles, décision par le niveau 2. Mémo de rédaction : phrases impératives, valeurs chiffrées, pas de « éventuellement » ; les xxx se tirent du sujet, pas de la mémoire.",
    },
    objectives: [
      "Structurer une FIT du matériel à la sanction",
      "Chiffrer ou référencer explicitement les critères d'acceptation",
      "Fixer recouvrement et vitesse de balayage dans la procédure",
      "Rédiger pour un niveau 1 : impératif, valeurs, rien d'implicite",
    ],
    commonErrors: [
      "Laisser les critères d'acceptation à l'appréciation de l'opérateur",
      "Mémoriser un couple recouvrement/vitesse universel",
      "Remplacer un critère par une photo jointe",
    ],
  },
];

export const EXPLANATION_BY_CHAPTER: Record<string, ChapterExplanation> = Object.fromEntries(
  CHAPTER_EXPLANATIONS.map((e) => [e.chapter, e]),
);

export function explanationForChapter(chapter: string): ChapterExplanation | undefined {
  return EXPLANATION_BY_CHAPTER[chapter];
}

/** Niveau d'explication adapté à une maîtrise (0–100). */
export function levelForMastery(mastery: number): ExplanationLevel {
  if (mastery < 40) return "beginner";
  if (mastery < 75) return "intermediate";
  return "advanced";
}

/** Niveau suivant pour « Explique-moi autrement » (cycle). */
export function nextLevel(level: ExplanationLevel): ExplanationLevel {
  if (level === "beginner") return "intermediate";
  if (level === "intermediate") return "advanced";
  return "beginner";
}
