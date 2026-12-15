/**
 * Taxonomie des compétences du formateur intelligent.
 *
 * Chaque question du QCM est rattachée à une ou plusieurs compétences et à
 * un niveau de difficulté pédagogique :
 *   1 = comprendre (définitions, principes)
 *   2 = appliquer (formules, situations simples)
 *   3 = analyser (jugement technique, pièges d'examen)
 */

export type Difficulty = 1 | 2 | 3;

export type Skill = {
  id: string;
  label: string;
  chapter: string;
  prerequisites?: string[];
};

export const SKILLS: Skill[] = [
  // 01 — Ondes
  { id: "ondes.modes", label: "Modes OL et OT", chapter: "ondes" },
  {
    id: "ondes.surface-guidees",
    label: "Ondes de surface et modes guidés",
    chapter: "ondes",
    prerequisites: ["ondes.modes"],
  },
  {
    id: "ondes.diffusion",
    label: "Grains et diffusion (scattering)",
    chapter: "ondes",
    prerequisites: ["ondes.modes"],
  },
  // 02 — Grandeurs
  {
    id: "grandeurs.lambda",
    label: "Longueur d'onde et résonance",
    chapter: "grandeurs",
    prerequisites: ["ondes.modes"],
  },
  {
    id: "grandeurs.impedance",
    label: "Impédance, réflexion et transmission",
    chapter: "grandeurs",
  },
  { id: "grandeurs.db", label: "Décibels et gain", chapter: "grandeurs" },
  // 03 — Snell
  {
    id: "snell.loi",
    label: "Loi de Snell-Descartes",
    chapter: "snell",
    prerequisites: ["ondes.modes"],
  },
  {
    id: "snell.critiques",
    label: "Angles critiques",
    chapter: "snell",
    prerequisites: ["snell.loi"],
  },
  {
    id: "snell.angle-marque",
    label: "Angle marqué du palpeur",
    chapter: "snell",
    prerequisites: ["snell.critiques"],
  },
  // 04 — Champs
  {
    id: "champs.fresnel",
    label: "Champ proche (Fresnel)",
    chapter: "champs",
    prerequisites: ["grandeurs.lambda"],
  },
  {
    id: "champs.divergence",
    label: "Divergence et champ lointain",
    chapter: "champs",
    prerequisites: ["champs.fresnel"],
  },
  // 05 — Géométrie
  {
    id: "geometrie.skip",
    label: "½ skip, skip et distances",
    chapter: "geometrie",
    prerequisites: ["snell.angle-marque"],
  },
  {
    id: "geometrie.profondeur",
    label: "Parcours, profondeur et repli",
    chapter: "geometrie",
    prerequisites: ["geometrie.skip"],
  },
  // 06 — Étalonnage
  {
    id: "etalonnage.v1",
    label: "Cale V1 et point d'émergence",
    chapter: "etalonnage",
    prerequisites: ["geometrie.profondeur"],
  },
  {
    id: "etalonnage.verifs",
    label: "Vérifications et tolérances",
    chapter: "etalonnage",
    prerequisites: ["etalonnage.v1"],
  },
  {
    id: "etalonnage.sb",
    label: "Rapport signal / bruit",
    chapter: "etalonnage",
    prerequisites: ["grandeurs.db"],
  },
  // 07 — AVG
  {
    id: "avg.principe",
    label: "Principe AVG / DGS",
    chapter: "avg",
    prerequisites: ["champs.fresnel", "grandeurs.db"],
  },
  { id: "avg.dac-tcg", label: "DAC et TCG", chapter: "avg", prerequisites: ["avg.principe"] },
  {
    id: "avg.dimensionnement",
    label: "Dimensionnement −6 dB / −20 dB",
    chapter: "avg",
    prerequisites: ["avg.dac-tcg", "champs.divergence"],
  },
  // 08 — Forge
  { id: "forge.defauts", label: "Défauts des pièces forgées", chapter: "forge" },
  {
    id: "forge.norme",
    label: "Norme forge et couplage",
    chapter: "forge",
    prerequisites: ["forge.defauts", "grandeurs.impedance"],
  },
  // 09 — FIT
  { id: "fit.criteres", label: "Critères et responsabilités dans une FIT", chapter: "fit" },
  {
    id: "fit.parametres",
    label: "Paramètres de balayage d'une FIT",
    chapter: "fit",
    prerequisites: ["fit.criteres"],
  },
];

export const SKILL_BY_ID: Record<string, Skill> = Object.fromEntries(SKILLS.map((s) => [s.id, s]));

export function skillsOfChapter(chapter: string): Skill[] {
  return SKILLS.filter((s) => s.chapter === chapter);
}

export type QuestionTagging = {
  skills: string[];
  difficulty: Difficulty;
};

/** Rattachement de chaque question existante (q1..q28) à ses compétences. */
export const QUESTION_TAGGING: Record<string, QuestionTagging> = {
  q1: { skills: ["ondes.modes", "ondes.surface-guidees"], difficulty: 2 },
  q2: { skills: ["ondes.modes"], difficulty: 1 },
  q3: { skills: ["ondes.diffusion"], difficulty: 2 },
  q4: { skills: ["grandeurs.impedance"], difficulty: 1 },
  q5: { skills: ["grandeurs.impedance"], difficulty: 2 },
  q6: { skills: ["grandeurs.db"], difficulty: 2 },
  q7: { skills: ["snell.loi"], difficulty: 1 },
  q8: { skills: ["snell.loi", "ondes.modes"], difficulty: 1 },
  q9: { skills: ["snell.critiques"], difficulty: 2 },
  q10: { skills: ["snell.angle-marque"], difficulty: 2 },
  q11: { skills: ["champs.fresnel"], difficulty: 1 },
  q12: { skills: ["champs.fresnel"], difficulty: 2 },
  q13: { skills: ["champs.divergence"], difficulty: 2 },
  q14: { skills: ["geometrie.skip"], difficulty: 2 },
  q15: { skills: ["geometrie.profondeur"], difficulty: 2 },
  q16: { skills: ["etalonnage.v1"], difficulty: 1 },
  q17: { skills: ["etalonnage.verifs"], difficulty: 3 },
  q18: { skills: ["etalonnage.sb"], difficulty: 2 },
  q19: { skills: ["avg.principe"], difficulty: 1 },
  q20: { skills: ["avg.dac-tcg"], difficulty: 1 },
  q21: { skills: ["avg.dimensionnement"], difficulty: 3 },
  q22: { skills: ["forge.defauts"], difficulty: 2 },
  q23: { skills: ["forge.norme"], difficulty: 1 },
  q24: { skills: ["forge.norme"], difficulty: 3 },
  q25: { skills: ["fit.criteres"], difficulty: 2 },
  q26: { skills: ["fit.parametres"], difficulty: 3 },
  q27: { skills: ["grandeurs.impedance"], difficulty: 2 },
  q28: { skills: ["ondes.surface-guidees"], difficulty: 2 },
};

export function taggingOf(questionId: string): QuestionTagging {
  return QUESTION_TAGGING[questionId] ?? { skills: [], difficulty: 1 };
}

export function questionsForSkill(skillId: string, questionIds: string[]): string[] {
  return questionIds.filter((id) => taggingOf(id).skills.includes(skillId));
}
