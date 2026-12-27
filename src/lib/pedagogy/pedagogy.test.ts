import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { QUESTIONS } from "../quiz-data.ts";
import {
  computeMastery,
  createEmptyProfile,
  dueSkills,
  emptySkillState,
  globalMastery,
  nextIntervalDays,
  pickAdaptiveQuestions,
  recommendNextSession,
  recordAnswer,
  skillMastery,
  topMisconceptions,
  weakestSkills,
  HESITATION_MS,
} from "./engine.ts";
import { getMisconception, MISCONCEPTIONS } from "./misconceptions.ts";
import { QUESTION_TAGGING, SKILLS, SKILL_BY_ID } from "./skills.ts";
import { CHAPTER_EXPLANATIONS, levelForMastery } from "./explanations.ts";
import { MATERIALS, STEEL_L, STEEL_T, WATER_L } from "../materials.ts";

const NOW = 1_700_000_000_000;
const DAY = 24 * 60 * 60 * 1000;

describe("données techniques utilisées dans les cours", () => {
  it("conserve des célérités cohérentes pour les exemples", () => {
    const water = MATERIALS.find((material) => material.id === "eau")!;
    const steel = MATERIALS.find((material) => material.id === "acier")!;
    assert.ok(water.vL !== null && Math.abs(water.vL - 1480) < 5);
    assert.equal(WATER_L, 1480);
    assert.equal(steel.vL, STEEL_L);
    assert.equal(steel.vT, STEEL_T);
  });

  it("calcule les exemples Snell et champ proche sans contradiction", () => {
    const sin7 = Math.sin((7 * Math.PI) / 180);
    const olAngle = Math.asin((sin7 * 5950) / 1480);
    const otAngle = Math.asin((sin7 * 3200) / 1480);
    assert.ok(Math.abs((olAngle * 180) / Math.PI - 29.4) < 0.2);
    assert.ok(Math.abs((otAngle * 180) / Math.PI - 15.3) < 0.2);

    const diameter = 20;
    const frequencyHz = 2e6;
    const wavelength = (STEEL_L / frequencyHz) / 0.001;
    const nearField = (diameter * diameter) / (4 * wavelength);
    assert.ok(Math.abs(wavelength - 2.96) < 0.01);
    assert.ok(Math.abs(nearField - 33.8) < 0.2);
  });
});

function question(id: string) {
  const q = QUESTIONS.find((x) => x.id === id);
  assert.ok(q, `question ${id} introuvable`);
  return q;
}

describe("taxonomie et couverture", () => {
  it("chaque question est taguée avec des compétences existantes", () => {
    for (const q of QUESTIONS) {
      const tagging = QUESTION_TAGGING[q.id];
      assert.ok(tagging, `${q.id} sans tagging`);
      assert.ok(tagging.skills.length >= 1, `${q.id} sans compétence`);
      for (const skillId of tagging.skills) {
        assert.ok(SKILL_BY_ID[skillId], `compétence inconnue ${skillId}`);
      }
      // La première compétence est celle du chapitre de la question ;
      // une compétence secondaire peut relever d'un chapitre voisin.
      assert.equal(SKILL_BY_ID[tagging.skills[0]].chapter, q.chapter);
      assert.ok([1, 2, 3].includes(tagging.difficulty));
    }
  });

  it("chaque choix incorrect a une misconception, chaque bonne réponse non", () => {
    for (const q of QUESTIONS) {
      q.choices.forEach((_, idx) => {
        const m = getMisconception(q.id, idx);
        if (idx === q.answer) {
          assert.equal(m, undefined, `${q.id} choix ${idx} correct mais tagué`);
        } else {
          assert.ok(m, `${q.id} choix ${idx} sans misconception`);
          assert.ok(m.label.length > 0 && m.feedback.length > 20);
          for (const skillId of m.reviewSkills) {
            assert.ok(SKILL_BY_ID[skillId], `reviewSkill inconnu ${skillId}`);
          }
        }
      });
    }
  });

  it("chaque chapitre a une explication à trois niveaux", () => {
    const chapters = [...new Set(QUESTIONS.map((q) => q.chapter))];
    assert.equal(chapters.length, 9);
    for (const chapter of chapters) {
      const e = CHAPTER_EXPLANATIONS.find((x) => x.chapter === chapter);
      assert.ok(e, `chapitre ${chapter} sans explication`);
      assert.ok(e.explanations.beginner.length > 50);
      assert.ok(e.explanations.intermediate.length > 50);
      assert.ok(e.explanations.advanced.length > 50);
      assert.ok(e.objectives.length >= 3);
      assert.ok(e.commonErrors.length >= 2);
    }
  });

  it("les ids de misconceptions sont uniques", () => {
    const ids = Object.values(MISCONCEPTIONS).flatMap((byChoice) =>
      Object.values(byChoice).map((m) => m.id),
    );
    assert.equal(new Set(ids).size, ids.length);
  });
});

describe("calcul de maîtrise", () => {
  it("une bonne réponse fait monter la maîtrise, un échec la fait chuter", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q2"), 1, NOW);
    const afterSuccess = skillMastery(profile, "ondes.modes", NOW);
    assert.ok(afterSuccess > 0, "maîtrise nulle après réussite");

    profile = recordAnswer(profile, question("q2"), 0, NOW + 1000);
    const afterFailure = skillMastery(profile, "ondes.modes", NOW + 1000);
    assert.ok(afterFailure < afterSuccess, "l'échec doit faire chuter la maîtrise");
  });

  it("une question difficile rapporte plus qu'une facile", () => {
    let easy = createEmptyProfile(NOW);
    easy = recordAnswer(easy, question("q2"), 1, NOW); // difficulté 1
    let hard = createEmptyProfile(NOW);
    hard = recordAnswer(hard, question("q21"), 2, NOW); // difficulté 3
    assert.ok(
      skillMastery(hard, "avg.dimensionnement", NOW) > skillMastery(easy, "ondes.modes", NOW),
    );
  });

  it("la maîtrise décroît avec le temps sans pratique", () => {
    const state = {
      ...emptySkillState(),
      attempts: 3,
      successes: 3,
      mastery: 90,
      lastAttemptAt: NOW,
    };
    const fresh = computeMastery(state, NOW);
    const later = computeMastery(state, NOW + 60 * DAY);
    assert.ok(later < fresh, "pas de décroissance temporelle");
    assert.ok(later > 0);
  });

  it("maîtrise globale = moyenne des compétences évaluées", () => {
    let profile = createEmptyProfile(NOW);
    assert.equal(globalMastery(profile, NOW), 0);
    profile = recordAnswer(profile, question("q2"), 1, NOW);
    profile = recordAnswer(profile, question("q6"), 1, NOW);
    const expected =
      (skillMastery(profile, "ondes.modes", NOW) + skillMastery(profile, "grandeurs.db", NOW)) / 2;
    assert.ok(Math.abs(globalMastery(profile, NOW) - expected) < 0.2);
  });
});

describe("répétition espacée", () => {
  it("échec → révision quasi immédiate, réussite → intervalles croissants", () => {
    assert.ok(nextIntervalDays(false, 0) < 1);
    assert.equal(nextIntervalDays(true, 1), 3);
    assert.equal(nextIntervalDays(true, 2), 7);
    assert.equal(nextIntervalDays(true, 3), 15);
    assert.equal(nextIntervalDays(true, 4), 30);
    assert.equal(nextIntervalDays(true, 9), 30);
  });

  it("une réussite hésitante revient le lendemain", () => {
    assert.equal(nextIntervalDays(true, 3, HESITATION_MS + 1), 1);
  });

  it("dueSkills remonte les compétences à échéance", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q2"), 0, NOW); // échec
    assert.deepEqual(dueSkills(profile, NOW), []);
    const due = dueSkills(profile, NOW + 11 * 60 * 1000);
    assert.deepEqual(due, ["ondes.modes"]);

    profile = recordAnswer(profile, question("q2"), 1, NOW + 12 * 60 * 1000);
    assert.deepEqual(dueSkills(profile, NOW + 2 * DAY), []);
    assert.deepEqual(dueSkills(profile, NOW + 4 * DAY), ["ondes.modes"]);
  });
});

describe("détection des erreurs et des lacunes", () => {
  it("un échec enregistre la misconception du choix", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q11"), 0, NOW);
    const record = profile.history[0];
    assert.equal(record.correct, false);
    assert.equal(record.misconceptionId, "q11-fresnel-monotone");
    assert.deepEqual(topMisconceptions(profile, 1), [{ id: "q11-fresnel-monotone", count: 1 }]);
  });

  it("weakestSkills classe la compétence ratée en premier", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q2"), 1, NOW);
    profile = recordAnswer(profile, question("q2"), 1, NOW + 1);
    profile = recordAnswer(profile, question("q11"), 0, NOW + 2);
    assert.equal(weakestSkills(profile, NOW + 3, 1)[0], "champs.fresnel");
  });
});

describe("sélection adaptative et séance recommandée", () => {
  it("le mode errors ne propose que des questions déjà ratées", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q11"), 0, NOW);
    profile = recordAnswer(profile, question("q6"), 3, NOW + 1);
    profile = recordAnswer(profile, question("q2"), 1, NOW + 2);
    const picked = pickAdaptiveQuestions(profile, NOW + 3, {
      mode: "errors",
      count: 5,
    });
    assert.deepEqual(picked.map((q) => q.id).sort(), ["q11", "q6"]);
  });

  it("le mode harder privilégie les difficultés élevées", () => {
    let profile = createEmptyProfile(NOW);
    for (const q of QUESTIONS.slice(0, 10)) {
      profile = recordAnswer(profile, q, q.answer, NOW);
    }
    const picked = pickAdaptiveQuestions(profile, NOW + 1, {
      mode: "harder",
      count: 4,
    });
    assert.ok(picked.length > 0);
    assert.ok(
      picked.every((q) => QUESTION_TAGGING[q.id].difficulty >= 2),
      "une question facile a été proposée en mode harder",
    );
  });

  it("la séance cible la compétence due la plus faible, au bon niveau", () => {
    let profile = createEmptyProfile(NOW);
    profile = recordAnswer(profile, question("q11"), 0, NOW); // fresnel raté
    profile = recordAnswer(profile, question("q2"), 1, NOW + 1);
    const later = NOW + 20 * 60 * 1000;
    const session = recommendNextSession(profile, later, 5);
    assert.equal(session.skillId, "champs.fresnel");
    assert.equal(session.chapter, "champs");
    assert.equal(session.level, "beginner");
    assert.ok(session.dueCount >= 1);
    assert.ok(session.questionIds.length > 0);
    // Progression : difficultés non décroissantes.
    const difficulties = session.questionIds.map((id) => QUESTION_TAGGING[id].difficulty);
    assert.deepEqual(
      difficulties,
      [...difficulties].sort((a, b) => a - b),
    );
  });

  it("un profil vierge démarre un diagnostic sur la première compétence", () => {
    const session = recommendNextSession(createEmptyProfile(NOW), NOW, 5);
    assert.equal(session.skillId, SKILLS[0].id);
    assert.equal(session.level, levelForMastery(0));
    assert.ok(session.questionIds.length > 0);
  });
});
