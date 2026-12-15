/**
 * Plan de révision complet et séance guidée « révision complète ».
 *
 * Le formateur pilote tout le cours : état d'avancement des 9 chapitres,
 * ordre de travail conseillé (échéances de répétition espacée et lacunes
 * d'abord, chapitres non vus ensuite dans l'ordre du cours), prochaine
 * action par chapitre avec lien profond vers la section concernée, et
 * séance guidée qui enchaîne lecture ciblée → questions → bilan, reprenable
 * là où l'utilisateur s'était arrêté (état persisté localement).
 *
 * Fonctions pures et testables, réutilisant le moteur existant
 * (compétences, maîtrise, répétition espacée). Aucun appel réseau.
 */

import { CHAPTERS } from "../nav.ts";
import { QUESTIONS, type Question } from "../quiz-data.ts";
import {
  chapterMastery,
  dueSkills,
  errorQuestionIds,
  pickAdaptiveQuestions,
  skillMastery,
  skillState,
  type LearnerProfile,
} from "./engine.ts";
import { levelForMastery, type ExplanationLevel } from "./explanations.ts";
import { SKILLS, SKILL_BY_ID, skillsOfChapter, taggingOf } from "./skills.ts";

/** Progression de lecture du cours, persistée localement avec le profil. */
export type CourseProgress = {
  /** slug chapitre → horodatage de lecture validée. */
  readChapters: Record<string, number>;
  /** "slug#section" → horodatage de lecture validée. */
  readSections: Record<string, number>;
  /** Séance guidée en cours (reprenable), ou null. */
  guided: GuidedSessionState | null;
};

export function emptyCourseProgress(): CourseProgress {
  return { readChapters: {}, readSections: {}, guided: null };
}

export function sectionKey(chapter: string, sectionId: string): string {
  return `${chapter}#${sectionId}`;
}

/**
 * Sections des chapitres (ancres H3 existantes dans src/content/*.tsx),
 * pour les liens profonds du formateur vers l'endroit précis à relire.
 */
export const CHAPTER_SECTIONS: Record<string, { id: string; title: string }[]> = {
  ondes: [
    { id: "surface", title: "Ondes de surface" },
    { id: "grains", title: "Taille des grains" },
    { id: "conversion", title: "Réflexion, réfraction, conversion de mode" },
    { id: "couplant", title: "Couplant" },
    { id: "traducteurs", title: "Traducteurs et techniques d'examen" },
  ],
  grandeurs: [
    { id: "lambda", title: "Longueur d'onde" },
    { id: "piezo", title: "Épaisseur de l'élément piézo" },
    { id: "z", title: "Impédance acoustique — correction" },
    { id: "er-et", title: "Réflexion et transmission — amplitude vs intensité" },
    { id: "db", title: "Décibels — le langage du gain" },
    { id: "attenuation", title: "Atténuation et mesure d'épaisseur" },
  ],
  snell: [
    { id: "vitesses", title: "Vitesses à connaître (m/s)" },
    { id: "exemples", title: "Exemples chiffrés — eau → acier, i = 7°" },
    { id: "critiques", title: "Les deux angles critiques" },
    { id: "sabot", title: "Angle marqué du palpeur ≠ angle du sabot" },
  ],
  champs: [
    { id: "n0", title: "Champ proche — zone de Fresnel" },
    { id: "focale", title: "Zone de sensibilité autour du champ proche" },
    { id: "loin", title: "Champ lointain — zone de Fraunhofer" },
    { id: "morte", title: "Zone morte" },
    { id: "resolution", title: "Pouvoir de résolution" },
  ],
  geometrie: [
    { id: "trig", title: "Les trois grandeurs liées" },
    { id: "skip", title: "½ skip et skip" },
    { id: "rebond", title: "Après le ½ skip : profondeur « repliée »" },
  ],
  etalonnage: [
    { id: "v1", title: "La cale V1 — bloc n° 1" },
    { id: "droit", title: "Procédure A — palpeur droit (E/R)" },
    { id: "angle", title: "Procédure B — palpeur d'angle 45°" },
  ],
  avg: [
    { id: "ex1", title: "Exemple 1 — construction complète" },
    { id: "ex2", title: "Exemple 2 — lecture directe constructeur" },
    { id: "dac-tcg", title: "DAC, CAD, TCG — ne pas les confondre" },
    { id: "sizing", title: "Dimensionnement −6 dB et −20 dB" },
    { id: "seuils", title: "Réglage en sensibilité : référence, seuils et transfert" },
  ],
  forge: [
    { id: "produits", title: "Les produits forgés" },
    { id: "defauts", title: "Trois familles de défauts — tableau de révision" },
    { id: "classes", title: "EN 10228-3 — ce qu'il faut retenir" },
    { id: "moulees", title: "Et les pièces moulées ?" },
  ],
  fit: [
    { id: "soudures", title: "Contrôle des soudures — défauts et stratégie" },
    { id: "memo", title: "Mémo de rédaction" },
  ],
};

/**
 * Section à relire pour chaque compétence (lien profond du formateur).
 * Absent = haut du chapitre (la notion est traitée dès l'ouverture).
 */
export const SKILL_SECTION: Record<string, string | undefined> = {
  "ondes.modes": undefined,
  "ondes.surface-guidees": "surface",
  "ondes.diffusion": "grains",
  "grandeurs.lambda": "lambda",
  "grandeurs.impedance": "z",
  "grandeurs.db": "db",
  "snell.loi": "exemples",
  "snell.critiques": "critiques",
  "snell.angle-marque": "sabot",
  "champs.fresnel": "n0",
  "champs.divergence": "loin",
  "geometrie.skip": "skip",
  "geometrie.profondeur": "rebond",
  "etalonnage.v1": "v1",
  "etalonnage.verifs": "angle",
  "etalonnage.sb": "droit",
  "avg.principe": "ex1",
  "avg.dac-tcg": "dac-tcg",
  "avg.dimensionnement": "sizing",
  "forge.defauts": "defauts",
  "forge.norme": "classes",
  "fit.criteres": undefined,
  "fit.parametres": "memo",
};

export function sectionTitle(chapter: string, sectionId?: string): string | undefined {
  if (!sectionId) return undefined;
  return CHAPTER_SECTIONS[chapter]?.find((s) => s.id === sectionId)?.title;
}

export type ChapterStatus = "not-started" | "in-progress" | "mastered";

export const CHAPTER_STATUS_LABELS: Record<ChapterStatus, string> = {
  "not-started": "Non commencé",
  "in-progress": "En cours",
  mastered: "Maîtrisé",
};

export type ChapterActionKind =
  | "read"
  | "read-section"
  | "quiz"
  | "review-errors"
  | "due-review"
  | "harder";

export type ChapterAction = {
  kind: ChapterActionKind;
  label: string;
  chapter: string;
  sectionId?: string;
  skillId?: string;
  questionIds: string[];
};

export type ChapterPlan = {
  slug: string;
  num: string;
  title: string;
  status: ChapterStatus;
  /** Maîtrise moyenne des compétences évaluées du chapitre (null si aucune). */
  mastery: number | null;
  evaluatedSkills: number;
  totalSkills: number;
  dueSkillIds: string[];
  weakSkillIds: string[];
  read: boolean;
  nextAction: ChapterAction;
  /** Rang dans l'ordre de travail conseillé (1 = à faire d'abord). */
  workRank: number;
  rationale: string;
};

export type GlobalProgress = {
  /** Avancement du cours entier : maîtrise moyenne sur toutes les compétences (non évaluées = 0). */
  coursePercent: number;
  chaptersCovered: number;
  chaptersMastered: number;
  skillsMastered: number;
  skillsFragile: number;
  skillsUnknown: number;
  dueToday: number;
};

const MASTERED_THRESHOLD = 75;
const FRAGILE_THRESHOLD = 50;

export function chapterQuestions(chapter: string): Question[] {
  return QUESTIONS.filter((q) => q.chapter === chapter);
}

function chapterStatus(
  profile: LearnerProfile,
  chapter: string,
  now: number,
  progress: CourseProgress,
): ChapterStatus {
  const skills = skillsOfChapter(chapter);
  const evaluated = skills.filter((s) => skillState(profile, s.id).attempts > 0);
  const mastery = chapterMastery(profile, chapter, now);
  if (
    evaluated.length === skills.length &&
    mastery != null &&
    mastery >= MASTERED_THRESHOLD
  ) {
    return "mastered";
  }
  if (evaluated.length > 0 || progress.readChapters[chapter] != null) return "in-progress";
  return "not-started";
}

/** Compétence la plus faible du chapitre (évaluées d'abord), ou première non évaluée. */
function weakestChapterSkill(
  profile: LearnerProfile,
  chapter: string,
  now: number,
): string | undefined {
  const skills = skillsOfChapter(chapter);
  const evaluated = skills
    .filter((s) => skillState(profile, s.id).attempts > 0)
    .sort((a, b) => skillMastery(profile, a.id, now) - skillMastery(profile, b.id, now));
  if (evaluated.length > 0) return evaluated[0].id;
  return skills[0]?.id;
}

function chapterAction(
  profile: LearnerProfile,
  chapter: string,
  now: number,
  progress: CourseProgress,
  status: ChapterStatus,
  dueInChapter: string[],
): ChapterAction {
  const questions = chapterQuestions(chapter);
  const read = progress.readChapters[chapter] != null;
  const evaluated = skillsOfChapter(chapter).some(
    (s) => skillState(profile, s.id).attempts > 0,
  );
  const mastery = chapterMastery(profile, chapter, now);
  const weakest = weakestChapterSkill(profile, chapter, now);
  const errorsInChapter = errorQuestionIds(profile).filter((id) =>
    questions.some((q) => q.id === id),
  );

  if (dueInChapter.length > 0) {
    const skillId = [...dueInChapter].sort(
      (a, b) => skillMastery(profile, a, now) - skillMastery(profile, b, now),
    )[0];
    return {
      kind: "due-review",
      label: "Faire les révisions dues",
      chapter,
      skillId,
      sectionId: SKILL_SECTION[skillId],
      questionIds: pickAdaptiveQuestions(profile, now, {
        mode: "due",
        count: 6,
        questions,
      }).map((q) => q.id),
    };
  }
  if (!evaluated && !read) {
    return {
      kind: "read",
      label: "Lire le chapitre",
      chapter,
      skillId: weakest,
      sectionId: weakest ? SKILL_SECTION[weakest] : undefined,
      questionIds: [],
    };
  }
  if (!evaluated && read) {
    return {
      kind: "quiz",
      label: "Faire le QCM du chapitre",
      chapter,
      skillId: weakest,
      questionIds: pickAdaptiveQuestions(profile, now, { count: 6, questions }).map(
        (q) => q.id,
      ),
    };
  }
  if (mastery != null && mastery < FRAGILE_THRESHOLD && errorsInChapter.length > 0) {
    return {
      kind: "review-errors",
      label: "Réviser mes erreurs du chapitre",
      chapter,
      skillId: weakest,
      sectionId: weakest ? SKILL_SECTION[weakest] : undefined,
      questionIds: pickAdaptiveQuestions(profile, now, {
        mode: "errors",
        count: 6,
        questions,
      }).map((q) => q.id),
    };
  }
  if (mastery != null && mastery < FRAGILE_THRESHOLD) {
    return {
      kind: "read-section",
      label: "Relire la section ciblée",
      chapter,
      skillId: weakest,
      sectionId: weakest ? SKILL_SECTION[weakest] : undefined,
      questionIds: pickAdaptiveQuestions(profile, now, {
        count: 6,
        questions,
        skillIds: weakest ? [weakest] : undefined,
      }).map((q) => q.id),
    };
  }
  if (status === "mastered") {
    return {
      kind: "harder",
      label: "Entretenir : exercice plus difficile",
      chapter,
      skillId: weakest,
      questionIds: pickAdaptiveQuestions(profile, now, {
        mode: "harder",
        count: 4,
        questions,
      }).map((q) => q.id),
    };
  }
  return {
    kind: "quiz",
    label: "Faire les exercices du chapitre",
    chapter,
    skillId: weakest,
    questionIds: pickAdaptiveQuestions(profile, now, { count: 6, questions }).map((q) => q.id),
  };
}

/**
 * Score de priorité d'un chapitre dans l'ordre de travail :
 * échéances dues > lacunes évaluées > chapitres non vus (ordre du cours,
 * qui respecte les prérequis) > chapitres maîtrisés (entretien).
 */
function priorityScore(
  plan: Omit<ChapterPlan, "workRank">,
  courseIndex: number,
): number {
  let score = 0;
  if (plan.dueSkillIds.length > 0) score += 1000 + plan.dueSkillIds.length * 10;
  if (plan.status === "in-progress") {
    score += 500 + (100 - (plan.mastery ?? 0));
  } else if (plan.status === "not-started") {
    score += 300 - courseIndex;
  } else {
    score += 50 + (100 - (plan.mastery ?? 100)) / 10;
  }
  score += plan.weakSkillIds.length * 5;
  return score;
}

function chapterRationale(plan: Omit<ChapterPlan, "workRank">): string {
  if (plan.dueSkillIds.length > 0) {
    const labels = plan.dueSkillIds.map((id) => SKILL_BY_ID[id]?.label ?? id).join(", ");
    return `Révision due : ${labels}.`;
  }
  if (plan.status === "not-started") return "Chapitre pas encore vu : à découvrir dans l'ordre du cours.";
  if (plan.status === "mastered") return "Chapitre maîtrisé : entretien espacé seulement.";
  if (plan.mastery != null && plan.mastery < FRAGILE_THRESHOLD) {
    return "Lacunes repérées : consolider avant d'avancer.";
  }
  if (plan.mastery == null) return "Chapitre lu mais pas encore évalué : passer aux exercices.";
  return "En bonne voie : continuer les exercices pour verrouiller.";
}

/**
 * Plan complet des 9 chapitres, trié par ordre de travail conseillé
 * (workRank 1 = premier à traiter). L'ordre du cours est conservé dans
 * `num` pour l'affichage chronologique si besoin.
 */
export function buildCoursePlan(
  profile: LearnerProfile,
  now: number,
  progress: CourseProgress,
): ChapterPlan[] {
  const due = new Set(dueSkills(profile, now));
  const plans = CHAPTERS.map((c, courseIndex) => {
    const skills = skillsOfChapter(c.slug);
    const evaluated = skills.filter((s) => skillState(profile, s.id).attempts > 0);
    const dueInChapter = skills.map((s) => s.id).filter((id) => due.has(id));
    const weak = evaluated
      .filter((s) => skillMastery(profile, s.id, now) < FRAGILE_THRESHOLD)
      .sort((a, b) => skillMastery(profile, a.id, now) - skillMastery(profile, b.id, now))
      .map((s) => s.id);
    const status = chapterStatus(profile, c.slug, now, progress);
    const base: Omit<ChapterPlan, "workRank" | "rationale"> = {
      slug: c.slug,
      num: c.num,
      title: c.title,
      status,
      mastery: chapterMastery(profile, c.slug, now),
      evaluatedSkills: evaluated.length,
      totalSkills: skills.length,
      dueSkillIds: dueInChapter,
      weakSkillIds: weak,
      read: progress.readChapters[c.slug] != null,
      nextAction: chapterAction(profile, c.slug, now, progress, status, dueInChapter),
    };
    const withRationale: Omit<ChapterPlan, "workRank"> = {
      ...base,
      rationale: chapterRationale({ ...base, rationale: "" }),
    };
    return { plan: withRationale, score: priorityScore(withRationale, courseIndex), courseIndex };
  });

  plans.sort((a, b) => b.score - a.score || a.courseIndex - b.courseIndex);
  return plans.map((p, i) => ({ ...p.plan, workRank: i + 1 }));
}

export function globalProgress(
  profile: LearnerProfile,
  now: number,
  progress: CourseProgress,
): GlobalProgress {
  const plan = buildCoursePlan(profile, now, progress);
  const mastered = SKILLS.filter(
    (s) =>
      skillState(profile, s.id).attempts > 0 &&
      skillMastery(profile, s.id, now) >= MASTERED_THRESHOLD,
  ).length;
  const fragile = SKILLS.filter(
    (s) =>
      skillState(profile, s.id).attempts > 0 &&
      skillMastery(profile, s.id, now) < FRAGILE_THRESHOLD,
  ).length;
  const unknown = SKILLS.filter((s) => skillState(profile, s.id).attempts === 0).length;
  const coursePercent = Math.round(
    SKILLS.reduce((acc, s) => acc + skillMastery(profile, s.id, now), 0) / SKILLS.length,
  );
  return {
    coursePercent,
    chaptersCovered: plan.filter((p) => p.status !== "not-started").length,
    chaptersMastered: plan.filter((p) => p.status === "mastered").length,
    skillsMastered: mastered,
    skillsFragile: fragile,
    skillsUnknown: unknown,
    dueToday: dueSkills(profile, now).length,
  };
}

/* ------------------------------------------------------------------ */
/* Séance guidée « révision complète »                                 */
/* ------------------------------------------------------------------ */

export type GuidedStepKind = "read" | "question" | "recap";

export type GuidedStep = {
  id: string;
  kind: GuidedStepKind;
  chapter: string;
  sectionId?: string;
  skillId?: string;
  questionId?: string;
  title: string;
  /** Niveau d'explication adapté à la maîtrise de la compétence visée. */
  level?: ExplanationLevel;
};

export type GuidedAnswer = { choice: number; correct: boolean; at: number };

export type GuidedSessionState = {
  id: string;
  startedAt: number;
  updatedAt: number;
  steps: GuidedStep[];
  stepIndex: number;
  answers: Record<string, GuidedAnswer>;
  finished: boolean;
};

export type GuidedBuildOptions = {
  /** Nombre de chapitres enchaînés dans la séance (défaut 3). */
  chapters?: number;
  /** Questions par chapitre (défaut 3). */
  questionsPerChapter?: number;
};

/**
 * Construit une séance guidée : pour chacun des chapitres prioritaires
 * (ordre de travail du plan), une lecture ciblée de la section de la
 * compétence visée, puis les questions liées, et un bilan final.
 */
export function buildGuidedSession(
  profile: LearnerProfile,
  now: number,
  progress: CourseProgress,
  options: GuidedBuildOptions = {},
): GuidedSessionState {
  const chapterCount = options.chapters ?? 3;
  const perChapter = options.questionsPerChapter ?? 3;
  const plan = buildCoursePlan(profile, now, progress);
  const targeted = plan.slice(0, chapterCount);

  const steps: GuidedStep[] = [];
  for (const chapterPlan of targeted) {
    const skillId =
      chapterPlan.nextAction.skillId ?? weakestChapterSkill(profile, chapterPlan.slug, now);
    const sectionId = skillId ? SKILL_SECTION[skillId] : undefined;
    const mastery = skillId ? skillMastery(profile, skillId, now) : 0;
    const secTitle = sectionTitle(chapterPlan.slug, sectionId);
    steps.push({
      id: `read-${chapterPlan.slug}`,
      kind: "read",
      chapter: chapterPlan.slug,
      sectionId,
      skillId,
      level: levelForMastery(mastery),
      title: secTitle
        ? `Lire : ${secTitle} (${chapterPlan.title})`
        : `Lire le chapitre ${chapterPlan.num} — ${chapterPlan.title}`,
    });

    const questions = chapterQuestions(chapterPlan.slug);
    let picked = pickAdaptiveQuestions(profile, now, {
      count: perChapter,
      questions,
      skillIds: skillId ? [skillId, ...chapterPlan.dueSkillIds, ...chapterPlan.weakSkillIds] : undefined,
    });
    if (picked.length === 0) picked = questions.slice(0, perChapter);
    // Ordre progressif : difficulté croissante.
    picked = [...picked].sort(
      (a, b) => taggingOf(a.id).difficulty - taggingOf(b.id).difficulty,
    );
    for (const q of picked) {
      steps.push({
        id: `q-${q.id}`,
        kind: "question",
        chapter: chapterPlan.slug,
        skillId: taggingOf(q.id).skills[0],
        questionId: q.id,
        title: `Question — ${SKILL_BY_ID[taggingOf(q.id).skills[0]]?.label ?? chapterPlan.title}`,
      });
    }
  }
  steps.push({
    id: "recap",
    kind: "recap",
    chapter: targeted[0]?.slug ?? CHAPTERS[0].slug,
    title: "Bilan de la révision guidée",
  });

  return {
    id: `guided-${now}`,
    startedAt: now,
    updatedAt: now,
    steps,
    stepIndex: 0,
    answers: {},
    finished: false,
  };
}

export function currentGuidedStep(state: GuidedSessionState): GuidedStep | undefined {
  return state.steps[state.stepIndex];
}

export function guidedProgress(state: GuidedSessionState): {
  done: number;
  total: number;
  percent: number;
} {
  const total = state.steps.length;
  const done = state.finished ? total : Math.min(state.stepIndex, total);
  return { done, total, percent: total === 0 ? 100 : Math.round((done / total) * 100) };
}

/** Passe à l'étape suivante ; marque la séance terminée après le bilan. */
export function advanceGuided(state: GuidedSessionState, now: number): GuidedSessionState {
  const step = currentGuidedStep(state);
  if (!step || state.finished) return state;
  if (step.kind === "recap" || state.stepIndex + 1 >= state.steps.length) {
    return { ...state, finished: true, stepIndex: state.steps.length - 1, updatedAt: now };
  }
  return { ...state, stepIndex: state.stepIndex + 1, updatedAt: now };
}

export function recordGuidedAnswer(
  state: GuidedSessionState,
  questionId: string,
  choice: number,
  correct: boolean,
  now: number,
): GuidedSessionState {
  return {
    ...state,
    answers: { ...state.answers, [questionId]: { choice, correct, at: now } },
    updatedAt: now,
  };
}

/** Une séance guidée est reprenable si elle existe, n'est pas terminée et a des étapes. */
export function isGuidedResumable(state: GuidedSessionState | null): state is GuidedSessionState {
  return state != null && !state.finished && state.steps.length > 0;
}

/** Bilan de la séance guidée : réussites par chapitre, à partir des réponses enregistrées. */
export function guidedRecap(
  state: GuidedSessionState,
): { chapter: string; ok: number; total: number }[] {
  const byChapter = new Map<string, { ok: number; total: number }>();
  for (const step of state.steps) {
    if (step.kind !== "question" || !step.questionId) continue;
    const answer = state.answers[step.questionId];
    if (!answer) continue;
    const cur = byChapter.get(step.chapter) ?? { ok: 0, total: 0 };
    cur.total += 1;
    if (answer.correct) cur.ok += 1;
    byChapter.set(step.chapter, cur);
  }
  return [...byChapter.entries()].map(([chapter, r]) => ({ chapter, ...r }));
}
