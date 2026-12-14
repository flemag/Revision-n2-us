import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { Card, H3, Tag } from "@/components/content";
import { PedagogyQuestion, type AnsweredInfo } from "@/components/pedagogy-question";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  chapterMastery,
  coverage,
  dueSkills,
  errorQuestionIds,
  globalMastery,
  pickAdaptiveQuestions,
  recommendNextSession,
  skillMastery,
  skillState,
  topMisconceptions,
  weakestSkills,
  type PickMode,
} from "@/lib/pedagogy/engine";
import {
  explanationForChapter,
  LEVEL_LABELS,
  nextLevel,
  type ExplanationLevel,
} from "@/lib/pedagogy/explanations";
import { useLearnerStore } from "@/lib/pedagogy/learner-store";
import { MISCONCEPTIONS } from "@/lib/pedagogy/misconceptions";
import { SKILLS, SKILL_BY_ID, skillsOfChapter, taggingOf } from "@/lib/pedagogy/skills";
import { CHAPTERS } from "@/lib/nav";
import { QUESTIONS, type Question } from "@/lib/quiz-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/formateur")({ component: FormateurPage });

const MISCONCEPTION_LABEL: Record<string, string> = Object.fromEntries(
  Object.values(MISCONCEPTIONS).flatMap((byChoice) =>
    Object.values(byChoice).map((m) => [m.id, m.label]),
  ),
);

type SessionState = {
  title: string;
  questions: Question[];
  index: number;
  answers: AnsweredInfo[];
  finished: boolean;
};

function masteryTone(mastery: number): string {
  if (mastery >= 75) return "bg-good";
  if (mastery >= 45) return "bg-ot";
  return "bg-crit";
}

function FormateurPage() {
  const profile = useLearnerStore((s) => s.profile);
  const recordAnswer = useLearnerStore((s) => s.recordAnswer);
  const resetProfile = useLearnerStore((s) => s.resetProfile);
  const exportProfile = useLearnerStore((s) => s.exportProfile);
  const importProfile = useLearnerStore((s) => s.importProfile);
  const [now] = useState(() => Date.now());
  const [session, setSession] = useState<SessionState | null>(null);
  const [levelOverride, setLevelOverride] = useState<ExplanationLevel | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const hasProfile = profile.history.length > 0;
  const plan = useMemo(() => recommendNextSession(profile, now, 5), [profile, now]);
  const explanation = explanationForChapter(plan.chapter);
  const level = levelOverride ?? plan.level;
  const due = dueSkills(profile, now);
  const weak = weakestSkills(profile, now, 3);
  const topErrors = topMisconceptions(profile, 3);
  const acquired = SKILLS.filter(
    (s) => skillState(profile, s.id).attempts > 0 && skillMastery(profile, s.id, now) >= 75,
  );
  const toWork = SKILLS.filter(
    (s) => skillState(profile, s.id).attempts > 0 && skillMastery(profile, s.id, now) < 50,
  );
  const errorsCount = errorQuestionIds(profile).length;

  function startSession(title: string, questions: Question[]) {
    if (questions.length === 0) return;
    setSession({ title, questions, index: 0, answers: [], finished: false });
    setLevelOverride(null);
  }

  function startPlanned() {
    const questions = plan.questionIds
      .map((id) => QUESTIONS.find((q) => q.id === id))
      .filter((q): q is Question => q != null);
    startSession(`Séance : ${plan.skillLabel}`, questions);
  }

  function startMode(mode: PickMode, title: string, count = 6) {
    startSession(title, pickAdaptiveQuestions(profile, Date.now(), { mode, count }));
  }

  function handleAnswer(info: AnsweredInfo & { durationMs: number }) {
    recordAnswer(info.question, info.choice, info.durationMs);
    setSession((s) => (s ? { ...s, answers: [...s.answers, info] } : s));
  }

  function nextInSession() {
    setSession((s) => {
      if (!s) return s;
      if (s.index + 1 >= s.questions.length) return { ...s, finished: true };
      return { ...s, index: s.index + 1 };
    });
  }

  function downloadExport() {
    const blob = new Blob([exportProfile()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "profil-apprenant-us.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleImport(file: File) {
    const text = await file.text();
    setImportMessage(
      importProfile(text) ? "Profil importé." : "Fichier non reconnu : import annulé.",
    );
  }

  return (
    <article>
      <div className="mb-8">
        <span className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-ol">
          Formateur intelligent · 100 % local
        </span>
        <h1 className="font-sans text-3xl leading-tight tracking-tight md:text-4xl">
          Mon formateur
        </h1>
        <p className="mt-2 max-w-2xl text-[1.05rem] text-ink-muted">
          Ton formateur suit tes compétences, identifie tes erreurs fréquentes et adapte
          explications, exercices et révisions. Aucune IA externe : tout est calculé sur cet
          appareil, à partir des contenus du cahier.
        </p>
      </div>

      {!hasProfile && !session ? (
        <Card className="mb-8">
          <h2 className="mt-0 mb-2 font-sans text-lg">Commencer par un diagnostic</h2>
          <p className="mt-0 text-sm text-ink-2">
            Le formateur ne te connaît pas encore. Fais le QCM complet ou une séance de diagnostic :
            chaque réponse alimentera ton profil de compétences et tes révisions espacées.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={() => startMode("adaptive", "Séance de diagnostic", 8)}>
              Séance de diagnostic
            </Button>
            <Link to="/quiz" className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}>
              QCM complet (28 questions)
            </Link>
          </div>
        </Card>
      ) : null}

      {session ? (
        <section className="mb-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="mt-0 mb-0 font-sans text-xl">{session.title}</h2>
            <Button variant="ghost" onClick={() => setSession(null)}>
              Quitter la séance
            </Button>
          </div>
          {session.finished ? (
            <SessionSummary
              answers={session.answers}
              onClose={() => setSession(null)}
              onRestart={() => startSession(session.title, session.questions)}
            />
          ) : (
            <PedagogyQuestion
              question={session.questions[session.index]}
              index={session.index}
              total={session.questions.length}
              nextLabel={
                session.index + 1 >= session.questions.length
                  ? "Voir le bilan"
                  : "Question suivante"
              }
              onAnswer={handleAnswer}
              onNext={nextInSession}
            />
          )}
        </section>
      ) : null}

      {hasProfile ? (
        <>
          <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Maîtrise globale"
              value={`${Math.round(globalMastery(profile, now))} %`}
            />
            <StatCard label="Compétences évaluées" value={`${coverage(profile)} %`} />
            <StatCard label="Révisions dues" value={String(due.length)} />
            <StatCard label="Réponses enregistrées" value={String(profile.history.length)} />
          </div>

          <Card className="mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="mt-0 mb-0 font-sans text-lg">Ma prochaine séance</h2>
              <Tag kind="ol">{plan.skillLabel}</Tag>
              {plan.dueCount > 0 ? (
                <Tag kind="ot">
                  {plan.dueCount} révision{plan.dueCount > 1 ? "s" : ""} due
                  {plan.dueCount > 1 ? "s" : ""}
                </Tag>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-ink-2">{plan.rationale}</p>
            {explanation ? (
              <div className="mt-4">
                <p className="mt-0 mb-2 font-sans text-sm font-semibold">{explanation.notion}</p>
                <div className="mb-3 flex flex-wrap gap-2">
                  {(Object.keys(LEVEL_LABELS) as ExplanationLevel[]).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLevelOverride(l)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 font-mono text-xs",
                        level === l
                          ? "border-ol bg-ol-soft font-semibold text-ol"
                          : "border-line-strong text-ink-muted hover:border-ol",
                      )}
                    >
                      {LEVEL_LABELS[l]}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setLevelOverride(nextLevel(level))}
                    className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-ink-muted hover:border-ol hover:text-ol"
                  >
                    Explique-moi autrement
                  </button>
                </div>
                <p className="mt-0 text-[0.95rem] leading-relaxed text-ink-2">
                  {explanation.explanations[level]}
                </p>
                <ul className="mt-3 mb-0 space-y-1 text-sm text-ink-muted">
                  {explanation.objectives.map((o) => (
                    <li key={o}>Objectif : {o}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-2">
              <Button onClick={startPlanned}>Commencer ma séance</Button>
              <Link
                to="/chapitre/$slug"
                params={{ slug: plan.chapter }}
                className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}
              >
                Relire le chapitre
              </Link>
            </div>
          </Card>

          <div className="mb-8 grid gap-3 md:grid-cols-3">
            <ActionCard
              title="Réviser uniquement mes erreurs"
              detail={
                errorsCount > 0
                  ? `${errorsCount} question${errorsCount > 1 ? "s" : ""} déjà ratée${errorsCount > 1 ? "s" : ""}, avec l'erreur identifiée à chaque fois.`
                  : "Aucune erreur enregistrée pour le moment."
              }
              disabled={errorsCount === 0}
              onClick={() => startMode("errors", "Révision de mes erreurs", 8)}
            />
            <ActionCard
              title="Révisions dues"
              detail={
                due.length > 0
                  ? `${due.length} compétence${due.length > 1 ? "s" : ""} à échéance de répétition espacée.`
                  : "Rien n'est dû aujourd'hui : les intervalles courent."
              }
              disabled={due.length === 0}
              onClick={() => startMode("due", "Révisions dues", 8)}
            />
            <ActionCard
              title="Exercice plus difficile"
              detail="Questions « analyser » et difficultés supérieures sur tes acquis."
              onClick={() => startMode("harder", "Exercices plus difficiles", 6)}
            />
          </div>

          <H3>Mes principales lacunes</H3>
          {weak.length === 0 ? (
            <p className="text-sm text-ink-muted">
              Pas encore assez de réponses pour dégager des lacunes.
            </p>
          ) : (
            <div className="grid gap-3 md:grid-cols-3">
              {weak.map((id) => (
                <Card key={id}>
                  <div className="font-sans text-sm font-semibold">
                    {SKILL_BY_ID[id]?.label ?? id}
                  </div>
                  <div className="mt-2 font-mono text-2xl tabular-nums text-crit">
                    {Math.round(skillMastery(profile, id, now))} %
                  </div>
                  <p className="mt-1 mb-0 text-xs text-ink-muted">
                    {skillState(profile, id).successes} / {skillState(profile, id).attempts}{" "}
                    réussites
                  </p>
                </Card>
              ))}
            </div>
          )}
          {topErrors.length > 0 ? (
            <Card className="mt-4">
              <h3 className="mt-0 mb-2 font-sans text-base">Erreurs fréquentes identifiées</h3>
              <ul className="m-0 list-none space-y-1.5 p-0 text-sm text-ink-2">
                {topErrors.map((e) => (
                  <li key={e.id} className="flex items-baseline justify-between gap-3">
                    <span>{MISCONCEPTION_LABEL[e.id] ?? e.id}</span>
                    <span className="font-mono text-xs text-ink-muted">× {e.count}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          <H3>Maîtrise par chapitre</H3>
          <div className="space-y-4">
            {CHAPTERS.map((c) => {
              const cm = chapterMastery(profile, c.slug, now);
              return (
                <Card key={c.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link
                      to="/chapitre/$slug"
                      params={{ slug: c.slug }}
                      className="font-sans text-base font-semibold text-ink no-underline hover:text-ol"
                    >
                      {c.num} · {c.title}
                    </Link>
                    <span className="font-mono text-sm tabular-nums text-ink-muted">
                      {cm == null ? "non évalué" : `${Math.round(cm)} %`}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {skillsOfChapter(c.slug).map((s) => {
                      const st = skillState(profile, s.id);
                      const m = skillMastery(profile, s.id, now);
                      const isDue = due.includes(s.id);
                      return (
                        <div key={s.id}>
                          <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                            <span className="text-ink-2">
                              {s.label}
                              {isDue ? <Tag kind="ot"> révision due</Tag> : null}
                            </span>
                            <span className="font-mono text-xs tabular-nums text-ink-muted">
                              {st.attempts === 0 ? "—" : `${Math.round(m)} %`}
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-line">
                            <div
                              className={cn(
                                "h-full",
                                st.attempts === 0 ? "bg-line" : masteryTone(m),
                              )}
                              style={{ width: `${st.attempts === 0 ? 0 : m}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <Card>
              <h3 className="mt-0 mb-2 font-sans text-base">Notions acquises</h3>
              {acquired.length === 0 ? (
                <p className="mt-0 mb-0 text-sm text-ink-muted">
                  Aucune compétence à 75 % ou plus pour l'instant.
                </p>
              ) : (
                <ul className="m-0 list-none space-y-1 p-0 text-sm text-ink-2">
                  {acquired.map((s) => (
                    <li key={s.id}>
                      {s.label} · {Math.round(skillMastery(profile, s.id, now))} %
                    </li>
                  ))}
                </ul>
              )}
            </Card>
            <Card>
              <h3 className="mt-0 mb-2 font-sans text-base">À retravailler</h3>
              {toWork.length === 0 ? (
                <p className="mt-0 mb-0 text-sm text-ink-muted">
                  Aucune compétence évaluée sous 50 %.
                </p>
              ) : (
                <ul className="m-0 list-none space-y-1 p-0 text-sm text-ink-2">
                  {toWork.map((s) => (
                    <li key={s.id}>
                      {s.label} · {Math.round(skillMastery(profile, s.id, now))} %
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          <H3>Mon profil</H3>
          <Card>
            <p className="mt-0 text-sm text-ink-2">
              Ton profil est stocké uniquement sur cet appareil. Exporte-le en JSON pour le
              sauvegarder ou le transférer, ou réinitialise-le pour repartir de zéro.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" onClick={downloadExport}>
                Exporter mon profil (JSON)
              </Button>
              <Button variant="ghost" onClick={() => fileInput.current?.click()}>
                Importer un profil
              </Button>
              <input
                ref={fileInput}
                type="file"
                accept="application/json"
                className="hidden"
                aria-label="Importer un profil apprenant au format JSON"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleImport(f);
                  e.target.value = "";
                }}
              />
              {confirmReset ? (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      resetProfile();
                      setConfirmReset(false);
                      setSession(null);
                    }}
                  >
                    Confirmer la réinitialisation
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                    Annuler
                  </Button>
                </>
              ) : (
                <Button variant="ghost" onClick={() => setConfirmReset(true)}>
                  Réinitialiser mon profil
                </Button>
              )}
            </div>
            {importMessage ? <p className="mt-3 mb-0 text-sm text-ink-2">{importMessage}</p> : null}
          </Card>
        </>
      ) : null}
    </article>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="mt-0 mb-1 font-mono text-[11px] tracking-widest text-ink-muted uppercase">
        {label}
      </p>
      <p className="mt-0 mb-0 font-sans text-3xl font-semibold tabular-nums text-ol">{value}</p>
    </Card>
  );
}

function ActionCard({
  title,
  detail,
  disabled,
  onClick,
}: {
  title: string;
  detail: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <Card>
      <h3 className="mt-0 mb-1 font-sans text-base">{title}</h3>
      <p className="mt-0 text-sm text-ink-muted">{detail}</p>
      <Button className="mt-3" disabled={disabled} onClick={onClick}>
        Lancer
      </Button>
    </Card>
  );
}

function SessionSummary({
  answers,
  onClose,
  onRestart,
}: {
  answers: AnsweredInfo[];
  onClose: () => void;
  onRestart: () => void;
}) {
  const bySkill = useMemo(() => {
    const map = new Map<string, { ok: number; total: number }>();
    for (const a of answers) {
      for (const skillId of taggingOf(a.question.id).skills) {
        const cur = map.get(skillId) ?? { ok: 0, total: 0 };
        cur.total += 1;
        if (a.correct) cur.ok += 1;
        map.set(skillId, cur);
      }
    }
    return [...map.entries()];
  }, [answers]);
  const score = answers.filter((a) => a.correct).length;

  return (
    <div className="rounded-[var(--radius-lg)] bg-paper-card p-6 shadow-[var(--shadow-border)] md:p-8">
      <p className="mt-0 font-mono text-xs tracking-widest text-ink-muted uppercase">
        Bilan de séance
      </p>
      <p className="my-2 font-sans text-4xl font-semibold tabular-nums text-ol">
        {score} / {answers.length}
      </p>
      <div className="mt-4 space-y-2">
        {bySkill.map(([skillId, r]) => (
          <div key={skillId} className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-ink-2">{SKILL_BY_ID[skillId]?.label ?? skillId}</span>
            <span
              className={cn("font-mono tabular-nums", r.ok === r.total ? "text-good" : "text-crit")}
            >
              {r.ok}/{r.total}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-muted">
        Ton profil et tes prochaines révisions ont été mis à jour : les notions ratées reviendront
        vite, les réussites espacées tiendront plus longtemps.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={onClose}>Retour au tableau de bord</Button>
        <Button variant="ghost" onClick={onRestart}>
          Refaire la séance
        </Button>
      </div>
    </div>
  );
}
