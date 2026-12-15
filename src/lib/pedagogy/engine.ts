/**
 * Moteur pédagogique du formateur intelligent.
 *
 * Fonctions pures et testables : profil apprenant par compétence, calcul de
 * maîtrise (pondération par difficulté + décroissance temporelle), répétition
 * espacée simplifiée (type SM-2), détection des lacunes et génération de
 * séances adaptatives. Aucun appel réseau : tout est calculé localement.
 */

import { QUESTIONS, type Question } from "../quiz-data.ts";
import { levelForMastery, type ExplanationLevel } from "./explanations.ts";
import { getMisconception } from "./misconceptions.ts";
import { SKILLS, SKILL_BY_ID, skillsOfChapter, taggingOf, type Difficulty } from "./skills.ts";

export type AnswerRecord = {
  questionId: string;
  choice: number;
  correct: boolean;
  misconceptionId?: string;
  at: number;
  durationMs?: number;
};

export type SkillState = {
  attempts: number;
  successes: number;
  /** Maîtrise brute 0–100, avant décroissance temporelle. */
  mastery: number;
  /** Réussites consécutives. */
  streak: number;
  /** Intervalle courant de révision, en jours. */
  intervalDays: number;
  lastAttemptAt: number | null;
  nextReviewAt: number | null;
  /** Nombre d'occurrences par misconception id. */
  errorCounts: Record<string, number>;
};

export type LearnerProfile = {
  version: 1;
  createdAt: number;
  updatedAt: number;
  skills: Record<string, SkillState>;
  history: AnswerRecord[];
};

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
/** Au-delà de ce temps de réponse, une bonne réponse est « hésitante ». */
export const HESITATION_MS = 45_000;

export function emptySkillState(): SkillState {
  return {
    attempts: 0,
    successes: 0,
    mastery: 0,
    streak: 0,
    intervalDays: 0,
    lastAttemptAt: null,
    nextReviewAt: null,
    errorCounts: {},
  };
}

export function createEmptyProfile(now: number): LearnerProfile {
  return {
    version: 1,
    createdAt: now,
    updatedAt: now,
    skills: {},
    history: [],
  };
}

function difficultyWeight(d: Difficulty): number {
  return d === 1 ? 0.8 : d === 2 ? 1 : 1.25;
}

/**
 * Intervalle de révision (jours) après une réponse, logique SM-2 simplifiée :
 * échec → 10 minutes (même séance / jour même) ;
 * réussite hésitante → 1 jour ;
 * réussite → 3 / 7 / 15 / 30 jours selon la série de réussites.
 */
export function nextIntervalDays(
  correct: boolean,
  streakAfter: number,
  durationMs?: number,
): number {
  if (!correct) return 10 / (24 * 60);
  if (durationMs != null && durationMs > HESITATION_MS) return 1;
  if (streakAfter <= 1) return 3;
  if (streakAfter === 2) return 7;
  if (streakAfter === 3) return 15;
  return 30;
}

/** Maîtrise effective : maîtrise brute décrue avec le temps écoulé. */
export function computeMastery(state: SkillState, now: number): number {
  if (state.attempts === 0 || state.lastAttemptAt == null) return 0;
  const daysSince = Math.max(0, (now - state.lastAttemptAt) / DAY);
  // Décroissance douce : ~ -35 % après 45 jours sans pratique.
  const decay = Math.exp(-daysSince / 100);
  return clamp100(state.mastery * (0.65 + 0.35 * decay));
}

function clamp100(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v * 10) / 10));
}

function updateSkill(
  prev: SkillState,
  correct: boolean,
  difficulty: Difficulty,
  misconceptionId: string | undefined,
  now: number,
  durationMs?: number,
): SkillState {
  const w = difficultyWeight(difficulty);
  const streak = correct ? prev.streak + 1 : 0;
  let mastery: number;
  if (correct) {
    // Progression plus rapide sur les questions difficiles, ralentie près de 100.
    mastery = prev.mastery + (100 - prev.mastery) * 0.35 * w;
    if (durationMs != null && durationMs > HESITATION_MS) {
      mastery = prev.mastery + (100 - prev.mastery) * 0.15 * w;
    }
  } else {
    mastery = prev.mastery * 0.55;
  }
  const intervalDays = nextIntervalDays(correct, streak, durationMs);
  const errorCounts = { ...prev.errorCounts };
  if (!correct && misconceptionId) {
    errorCounts[misconceptionId] = (errorCounts[misconceptionId] ?? 0) + 1;
  }
  return {
    attempts: prev.attempts + 1,
    successes: prev.successes + (correct ? 1 : 0),
    mastery: clamp100(mastery),
    streak,
    intervalDays,
    lastAttemptAt: now,
    nextReviewAt: now + intervalDays * DAY,
    errorCounts,
  };
}

/**
 * Enregistre une réponse et renvoie un nouveau profil (fonction pure).
 * Met à jour toutes les compétences rattachées à la question.
 */
export function recordAnswer(
  profile: LearnerProfile,
  question: Question,
  choice: number,
  now: number,
  durationMs?: number,
): LearnerProfile {
  const correct = choice === question.answer;
  const misconception = correct ? undefined : getMisconception(question.id, choice);
  const { skills, difficulty } = taggingOf(question.id);

  const nextSkills = { ...profile.skills };
  for (const skillId of skills) {
    const prev = nextSkills[skillId] ?? emptySkillState();
    nextSkills[skillId] = updateSkill(
      prev,
      correct,
      difficulty,
      misconception?.id,
      now,
      durationMs,
    );
  }

  const record: AnswerRecord = {
    questionId: question.id,
    choice,
    correct,
    misconceptionId: misconception?.id,
    at: now,
    durationMs,
  };

  return {
    ...profile,
    updatedAt: now,
    skills: nextSkills,
    history: [...profile.history, record],
  };
}

export function skillState(profile: LearnerProfile, skillId: string): SkillState {
  return profile.skills[skillId] ?? emptySkillState();
}

export function skillMastery(profile: LearnerProfile, skillId: string, now: number): number {
  return computeMastery(skillState(profile, skillId), now);
}

/** Maîtrise globale : moyenne des compétences déjà évaluées (0 si aucune). */
export function globalMastery(profile: LearnerProfile, now: number): number {
  const attempted = SKILLS.filter((s) => skillState(profile, s.id).attempts > 0);
  if (attempted.length === 0) return 0;
  const sum = attempted.reduce((acc, s) => acc + skillMastery(profile, s.id, now), 0);
  return clamp100(sum / attempted.length);
}

/** Part des compétences déjà évaluées, en %. */
export function coverage(profile: LearnerProfile): number {
  const attempted = SKILLS.filter((s) => skillState(profile, s.id).attempts > 0).length;
  return Math.round((attempted / SKILLS.length) * 100);
}

export function chapterMastery(
  profile: LearnerProfile,
  chapter: string,
  now: number,
): number | null {
  const skills = skillsOfChapter(chapter).filter((s) => skillState(profile, s.id).attempts > 0);
  if (skills.length === 0) return null;
  const sum = skills.reduce((acc, s) => acc + skillMastery(profile, s.id, now), 0);
  return clamp100(sum / skills.length);
}

/** Compétences dont la révision est due (nextReviewAt <= now), plus en retard d'abord. */
export function dueSkills(profile: LearnerProfile, now: number): string[] {
  return SKILLS.filter((s) => {
    const st = skillState(profile, s.id);
    return st.attempts > 0 && st.nextReviewAt != null && st.nextReviewAt <= now;
  })
    .sort((a, b) => {
      const ra = skillState(profile, a.id).nextReviewAt ?? now;
      const rb = skillState(profile, b.id).nextReviewAt ?? now;
      return ra - rb;
    })
    .map((s) => s.id);
}

/** Compétences évaluées les plus faibles (maîtrise croissante, erreurs en départage). */
export function weakestSkills(profile: LearnerProfile, now: number, count = 3): string[] {
  return SKILLS.filter((s) => skillState(profile, s.id).attempts > 0)
    .sort((a, b) => {
      const ma = skillMastery(profile, a.id, now);
      const mb = skillMastery(profile, b.id, now);
      if (ma !== mb) return ma - mb;
      const ea = totalErrors(skillState(profile, a.id));
      const eb = totalErrors(skillState(profile, b.id));
      return eb - ea;
    })
    .slice(0, count)
    .map((s) => s.id);
}

export function totalErrors(state: SkillState): number {
  return Object.values(state.errorCounts).reduce((a, b) => a + b, 0);
}

/** Erreurs les plus fréquentes, comptées une fois par réponse (historique). */
export function topMisconceptions(
  profile: LearnerProfile,
  count = 3,
): { id: string; count: number }[] {
  const totals = new Map<string, number>();
  for (const r of profile.history) {
    if (r.misconceptionId) {
      totals.set(r.misconceptionId, (totals.get(r.misconceptionId) ?? 0) + 1);
    }
  }
  return [...totals.entries()]
    .map(([id, n]) => ({ id, count: n }))
    .sort((a, b) => b.count - a.count)
    .slice(0, count);
}

/** Questions déjà ratées au moins une fois (pour « réviser mes erreurs »). */
export function errorQuestionIds(profile: LearnerProfile): string[] {
  const seen = new Set<string>();
  for (const r of profile.history) {
    if (!r.correct) seen.add(r.questionId);
  }
  return [...seen];
}

export type PickMode = "adaptive" | "errors" | "due" | "harder";

export type PickOptions = {
  count?: number;
  mode?: PickMode;
  /** Restreindre à ces compétences (mode adaptatif). */
  skillIds?: string[];
  questions?: Question[];
};

function questionScore(
  profile: LearnerProfile,
  q: Question,
  now: number,
  mode: PickMode,
  focus: Set<string>,
): number {
  const { skills, difficulty } = taggingOf(q.id);
  const masteries = skills.map((id) => skillMastery(profile, id, now));
  const minMastery = masteries.length ? Math.min(...masteries) : 0;
  const due = new Set(dueSkills(profile, now));
  const isDue = skills.some((id) => due.has(id));
  const inFocus = skills.some((id) => focus.has(id));
  const attempted = skills.some((id) => skillState(profile, id).attempts > 0);

  let score = 0;
  if (mode === "errors") {
    score += errorQuestionIds(profile).includes(q.id) ? 100 : -100;
  }
  if (mode === "due") {
    score += isDue ? 100 : -50;
  }
  if (mode === "harder") {
    score += difficulty * 20 + (attempted ? minMastery / 5 : -20);
  }
  if (inFocus) score += 40;
  if (isDue) score += 25;
  if (!attempted) score += 5;
  // Priorité aux compétences faibles, en gardant une progression de difficulté.
  score += (100 - minMastery) / 4;
  score += difficulty * 2;
  return score;
}

/**
 * Sélectionne des questions adaptées au profil, ordonnées de façon
 * progressive (difficulté croissante à score comparable).
 */
export function pickAdaptiveQuestions(
  profile: LearnerProfile,
  now: number,
  options: PickOptions = {},
): Question[] {
  const count = options.count ?? 5;
  const mode = options.mode ?? "adaptive";
  const pool = options.questions ?? QUESTIONS;
  const focus = new Set(
    options.skillIds ??
      (mode === "adaptive" ? [...dueSkills(profile, now), ...weakestSkills(profile, now, 3)] : []),
  );

  const scored = pool
    .map((q) => ({ q, score: questionScore(profile, q, now, mode, focus) }))
    .filter((x) => x.score > -50)
    .sort((a, b) => b.score - a.score);

  const picked = scored.slice(0, count).map((x) => x.q);
  // Ordre progressif : difficulté croissante, puis maîtrise croissante.
  return picked.sort((a, b) => {
    const da = taggingOf(a.id).difficulty;
    const db = taggingOf(b.id).difficulty;
    if (da !== db) return da - db;
    const ma = Math.min(...taggingOf(a.id).skills.map((id) => skillMastery(profile, id, now)), 100);
    const mb = Math.min(...taggingOf(b.id).skills.map((id) => skillMastery(profile, id, now)), 100);
    return ma - mb;
  });
}

export type SessionPlan = {
  skillId: string;
  skillLabel: string;
  chapter: string;
  level: ExplanationLevel;
  rationale: string;
  questionIds: string[];
  dueCount: number;
};

/**
 * Génère la prochaine séance : compétence prioritaire (révision due la plus
 * faible, sinon compétence la plus faible, sinon première non évaluée),
 * explication au niveau adapté et questions progressives ciblées.
 */
export function recommendNextSession(profile: LearnerProfile, now: number, count = 5): SessionPlan {
  const due = dueSkills(profile, now);
  const weak = weakestSkills(profile, now, 3);
  const unattempted = SKILLS.find((s) => skillState(profile, s.id).attempts === 0);

  let skillId: string;
  let rationale: string;
  if (due.length > 0) {
    // Parmi les révisions dues, la plus faible d'abord.
    skillId = [...due].sort(
      (a, b) => skillMastery(profile, a, now) - skillMastery(profile, b, now),
    )[0];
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
    skillIds: [skillId, ...due, ...weak],
  });

  return {
    skillId,
    skillLabel: skill?.label ?? skillId,
    chapter: skill?.chapter ?? "",
    level: levelForMastery(mastery),
    rationale,
    questionIds: questions.map((q) => q.id),
    dueCount: due.length,
  };
}
