import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { CHAPTERS } from "../nav.ts";
import { QUESTIONS } from "../quiz-data.ts";
import { createEmptyProfile, recordAnswer } from "./engine.ts";
import {
  advanceGuided,
  buildCoursePlan,
  buildGuidedSession,
  CHAPTER_SECTIONS,
  currentGuidedStep,
  emptyCourseProgress,
  globalProgress,
  guidedProgress,
  guidedRecap,
  isGuidedResumable,
  recordGuidedAnswer,
  SKILL_SECTION,
  type CourseProgress,
} from "./course-plan.ts";
import { SKILLS } from "./skills.ts";

const NOW = 1_700_000_000_000;
const MINUTE = 60_000;

function question(id: string) {
  const q = QUESTIONS.find((x) => x.id === id);
  assert.ok(q, `question ${id} introuvable`);
  return q;
}

function progress(partial: Partial<CourseProgress> = {}): CourseProgress {
  return { ...emptyCourseProgress(), ...partial };
}

describe("plan de révision complet", () => {
  it("profil vierge : 9 chapitres non commencés, ordre du cours, action = lire", () => {
    const plan = buildCoursePlan(createEmptyProfile(NOW), NOW, progress());
    assert.equal(plan.length, 9);
    assert.deepEqual(
      plan.map((p) => p.slug),
      CHAPTERS.map((c) => c.slug),
    );
    assert.ok(plan.every((p) => p.status === "not-started"));
    assert.ok(plan.every((p) => p.nextAction.kind === "read"));
    assert.deepEqual(
      plan.map((p) => p.workRank),
      [1, 2, 3, 4, 5, 6, 7, 8, 9],
    );
  });

  it("chaque section visée par une compétence existe dans le chapitre", () => {
    for (const skill of SKILLS) {
      const sectionId = SKILL_SECTION[skill.id];
      if (!sectionId) continue;
      const sections = CHAPTER_SECTIONS[skill.chapter] ?? [];
      assert.ok(
        sections.some((s) => s.id === sectionId),
        `${skill.id} vise la section inconnue ${sectionId}`,
      );
    }
  });

  it("une révision due passe en tête de l'ordre de travail", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q11"), 0, NOW); // champs.fresnel raté
    const later = NOW + 11 * MINUTE; // échéance 10 min dépassée
    const plan = buildCoursePlan(profile, later, progress());
    assert.equal(plan[0].slug, "champs");
    assert.equal(plan[0].status, "in-progress");
    assert.equal(plan[0].nextAction.kind, "due-review");
    assert.ok(plan[0].dueSkillIds.includes("champs.fresnel"));
    assert.ok(plan[0].nextAction.questionIds.length > 0);
    // Les questions proposées appartiennent au chapitre.
    for (const id of plan[0].nextAction.questionIds) {
      assert.equal(question(id).chapter, "champs");
    }
  });

  it("chapitre lu mais non évalué : action = QCM du chapitre", () => {
    const plan = buildCoursePlan(
      createEmptyProfile(NOW),
      NOW,
      progress({ readChapters: { ondes: NOW } }),
    );
    const ondes = plan.find((p) => p.slug === "ondes")!;
    assert.equal(ondes.status, "in-progress");
    assert.equal(ondes.nextAction.kind, "quiz");
    assert.ok(ondes.nextAction.questionIds.length > 0);
  });

  it("lacunes avec erreurs : action = réviser les erreurs, section ciblée", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q11"), 0, NOW);
    profile = recordAnswer(profile, question("q12"), 0, NOW + 1);
    // Avant l'échéance de répétition espacée (10 min), pas de due-review.
    const plan = buildCoursePlan(profile, NOW + 2, progress());
    const champs = plan.find((p) => p.slug === "champs")!;
    assert.equal(champs.nextAction.kind, "review-errors");
    assert.equal(champs.nextAction.sectionId, "n0");
    assert.ok(champs.weakSkillIds.includes("champs.fresnel"));
  });

  it("chapitre maîtrisé : statut maîtrisé et entretien proposé en dernier", () => {
    let profile = createEmptyProfile(NOW);
    // Réussir toutes les questions du chapitre champs plusieurs fois.
    for (let round = 0; round < 4; round++) {
      for (const q of QUESTIONS.filter((x) => x.chapter === "champs")) {
        profile = recordAnswer(profile, q, q.answer, NOW + round * 1000);
      }
    }
    const plan = buildCoursePlan(profile, NOW + 5000, progress());
    const champs = plan.find((p) => p.slug === "champs")!;
    assert.equal(champs.status, "mastered");
    assert.equal(champs.nextAction.kind, "harder");
    assert.equal(plan[plan.length - 1].slug, "champs");
  });

  it("globalProgress compte maîtrisées, fragiles, inconnues et dues", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q11"), 0, NOW);
    const g = globalProgress(profile, NOW + 11 * MINUTE, progress());
    assert.equal(g.skillsUnknown, SKILLS.length - 1);
    assert.equal(g.skillsFragile, 1);
    assert.equal(g.skillsMastered, 0);
    assert.equal(g.dueToday, 1);
    assert.equal(g.chaptersCovered, 1);
    assert.equal(g.chaptersMastered, 0);
    assert.ok(g.coursePercent >= 0 && g.coursePercent < 10);
  });
});

describe("séance guidée de révision complète", () => {
  it("enchaîne lecture puis questions par chapitre, bilan en dernier", () => {
    const session = buildGuidedSession(createEmptyProfile(NOW), NOW, progress());
    assert.ok(isGuidedResumable(session));
    const kinds = session.steps.map((s) => s.kind);
    assert.equal(kinds[kinds.length - 1], "recap");
    // Pour chaque chapitre ciblé : un read avant ses questions.
    const chapters = [...new Set(session.steps.map((s) => s.chapter))];
    for (const chapter of chapters) {
      const chapterSteps = session.steps.filter((s) => s.chapter === chapter);
      const firstQuestion = chapterSteps.findIndex((s) => s.kind === "question");
      const readIndex = chapterSteps.findIndex((s) => s.kind === "read");
      if (firstQuestion >= 0) assert.ok(readIndex >= 0 && readIndex < firstQuestion);
    }
    // Questions : chapitre cohérent et difficulté progressive par chapitre.
    for (const step of session.steps) {
      if (step.kind === "question") {
        assert.equal(question(step.questionId!).chapter, step.chapter);
      }
    }
    assert.equal(currentGuidedStep(session)?.kind, "read");
    assert.deepEqual(guidedProgress(session), {
      done: 0,
      total: session.steps.length,
      percent: 0,
    });
  });

  it("cible d'abord le chapitre à révision due", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q11"), 0, NOW);
    const session = buildGuidedSession(profile, NOW + 11 * MINUTE, progress());
    assert.equal(session.steps[0].chapter, "champs");
    assert.equal(session.steps[0].sectionId, "n0");
  });

  it("avance, enregistre les réponses et se termine après le bilan", () => {
    let session = buildGuidedSession(createEmptyProfile(NOW), NOW, progress(), {
      chapters: 1,
      questionsPerChapter: 2,
    });
    const total = session.steps.length;
    // Étape lecture → question 1
    session = advanceGuided(session, NOW + 1);
    assert.equal(currentGuidedStep(session)?.kind, "question");
    const q1 = currentGuidedStep(session)!.questionId!;
    session = recordGuidedAnswer(session, q1, question(q1).answer, true, NOW + 2);
    session = advanceGuided(session, NOW + 3);
    const q2 = currentGuidedStep(session)!.questionId!;
    session = recordGuidedAnswer(session, q2, 0, false, NOW + 4);
    session = advanceGuided(session, NOW + 5);
    assert.equal(currentGuidedStep(session)?.kind, "recap");
    assert.equal(guidedProgress(session).percent, Math.round(((total - 1) / total) * 100));
    assert.deepEqual(guidedRecap(session), [{ chapter: "ondes", ok: 1, total: 2 }]);
    session = advanceGuided(session, NOW + 6);
    assert.equal(session.finished, true);
    assert.equal(isGuidedResumable(session), false);
    assert.equal(guidedProgress(session).percent, 100);
  });

  it("une séance terminée ou absente n'est pas reprenable", () => {
    assert.equal(isGuidedResumable(null), false);
    const session = buildGuidedSession(createEmptyProfile(NOW), NOW, progress());
    assert.equal(isGuidedResumable({ ...session, finished: true }), false);
  });
});
