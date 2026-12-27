import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Card, H3, Tag } from "@/components/content";
import { PedagogyQuestion, type AnsweredInfo } from "@/components/pedagogy-question";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  advanceGuided,
  buildCoursePlan,
  buildGuidedSession,
  CHAPTER_STATUS_LABELS,
  currentGuidedStep,
  globalProgress,
  guidedProgress,
  guidedRecap,
  isGuidedResumable,
  recordGuidedAnswer,
  sectionTitle,
  type ChapterPlan,
  type GuidedStep,
} from "@/lib/pedagogy/course-plan";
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
import { getMisconception, MISCONCEPTIONS } from "@/lib/pedagogy/misconceptions";
import { SKILLS, SKILL_BY_ID, skillsOfChapter, taggingOf } from "@/lib/pedagogy/skills";
import { afterRender, focusAndScroll, scrollToElement } from "@/lib/scroll";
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

function statusTone(status: ChapterPlan["status"]): "ol" | "ot" | "neutral" {
  if (status === "mastered") return "ol";
  if (status === "in-progress") return "ot";
  return "neutral";
}

function FormateurPage() {
  const profile = useLearnerStore((s) => s.profile);
  const course = useLearnerStore((s) => s.course);
  const recordAnswer = useLearnerStore((s) => s.recordAnswer);
  const markSectionRead = useLearnerStore((s) => s.markSectionRead);
  const setGuided = useLearnerStore((s) => s.setGuided);
  const resetProfile = useLearnerStore((s) => s.resetProfile);
  const exportProfile = useLearnerStore((s) => s.exportProfile);
  const importProfile = useLearnerStore((s) => s.importProfile);
  const [now] = useState(() => Date.now());
  const [session, setSession] = useState<SessionState | null>(null);
  const [sessionNonce, setSessionNonce] = useState(0);
  const [levelOverride, setLevelOverride] = useState<ExplanationLevel | null>(null);
  const [guidedLevel, setGuidedLevel] = useState<ExplanationLevel | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const dashboardRef = useRef<HTMLElement>(null);
  const guidedRef = useRef<HTMLElement>(null);
  const guidedHeadingRef = useRef<HTMLHeadingElement>(null);
  const sessionRef = useRef<HTMLElement>(null);
  const sessionHeadingRef = useRef<HTMLHeadingElement>(null);
  const planRef = useRef<HTMLElement>(null);

  const hasProfile = profile.history.length > 0;
  const plan = useMemo(() => recommendNextSession(profile, now, 5), [profile, now]);
  const coursePlan = useMemo(
    () => buildCoursePlan(profile, now, course),
    [profile, now, course],
  );
  const progress = useMemo(() => globalProgress(profile, now, course), [profile, now, course]);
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

  const guided = course.guided;
  const guidedActive = isGuidedResumable(guided);
  const guidedStep = guidedActive ? currentGuidedStep(guided) : undefined;
  const guidedProg = guided ? guidedProgress(guided) : null;

  /* Placement : à l'ouverture d'une séance classique, amener l'écran sur
     la séance (elle s'affiche au-dessus du tableau de bord, hors champ
     quand on clique « Commencer » plus bas). */
  useEffect(() => {
    if (!session) return;
    afterRender(() => focusAndScroll(sessionHeadingRef.current ?? sessionRef.current));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionNonce]);

  /* Placement : à chaque étape de la séance guidée, revenir en haut de
     l'étape (lecture, question ou bilan). */
  const guidedStepIndex = guided?.stepIndex;
  useEffect(() => {
    if (!guidedActive) return;
    setGuidedLevel(null);
    afterRender(() => focusAndScroll(guidedHeadingRef.current ?? guidedRef.current));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guidedStepIndex]);

  function startSession(title: string, questions: Question[]) {
    if (questions.length === 0) return;
    setSession({ title, questions, index: 0, answers: [], finished: false });
    setSessionNonce((n) => n + 1);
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

  function startChapterAction(chapterPlan: ChapterPlan) {
    const questions = chapterPlan.nextAction.questionIds
      .map((id) => QUESTIONS.find((q) => q.id === id))
      .filter((q): q is Question => q != null);
    startSession(`${chapterPlan.title} — ${chapterPlan.nextAction.label}`, questions);
  }

  function closeSession() {
    setSession(null);
    afterRender(() => scrollToElement(dashboardRef.current));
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

  function launchGuided() {
    setGuided(buildGuidedSession(profile, Date.now(), course));
    afterRender(() => focusAndScroll(guidedHeadingRef.current ?? guidedRef.current));
  }

  function resumeGuided() {
    afterRender(() => focusAndScroll(guidedHeadingRef.current ?? guidedRef.current));
  }

  function guidedReadDone(step: GuidedStep) {
    if (!guided) return;
    markSectionRead(step.chapter, step.sectionId);
    setGuided(advanceGuided(guided, Date.now()));
  }

  function guidedAnswer(info: AnsweredInfo & { durationMs: number }) {
    if (!guided) return;
    recordAnswer(info.question, info.choice, info.durationMs);
    setGuided(
      recordGuidedAnswer(guided, info.question.id, info.choice, info.correct, Date.now()),
    );
  }

  function guidedNext() {
    if (!guided) return;
    setGuided(advanceGuided(guided, Date.now()));
  }

  function guidedFinishToPlan() {
    setGuided(null);
    afterRender(() => scrollToElement(planRef.current));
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

  const guidedQuestionSteps = guided?.steps.filter((s) => s.kind === "question") ?? [];
  const guidedQuestionIndex =
    guidedStep?.kind === "question"
      ? guidedQuestionSteps.findIndex((s) => s.id === guidedStep.id)
      : -1;

  return (
    <article className="formateur-page mx-auto max-w-6xl pb-10">
      <header className="formateur-hero mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-ol-soft px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ol">
            <span className="size-1.5 rounded-full bg-ol" /> Formateur UT2 · 100 % local
          </span>
          <h1 className="mb-1 font-sans text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Mon espace de formation</h1>
          <p className="m-0 max-w-2xl text-sm text-ink-muted md:text-base">Comprends tes résultats, cible tes difficultés et progresse à ton rythme. Tes données restent sur cet appareil.</p>
        </div>
        {hasProfile ? <div className="rounded-xl border border-line bg-paper-card px-4 py-3 sm:min-w-44"><p className="m-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">Maîtrise estimée</p><p className="m-0 font-sans text-3xl font-semibold tabular-nums text-ol">{Math.round(globalMastery(profile, now))}<span className="text-base"> %</span></p></div> : null}
      </header>
      <nav aria-label="Navigation du formateur" className="formateur-nav mb-6 flex gap-2 overflow-x-auto pb-2">
        {[["#tableau-de-bord", "Vue d'ensemble"], ["#plan", "Plan de révision"], ["#competences", "Compétences"], ["#erreurs", "Mes erreurs"], ["#profil", "Mon profil"]].map(([href, label]) => <a key={href} href={href} className="shrink-0 rounded-full border border-line-strong bg-paper-card px-4 py-2 font-sans text-xs font-semibold text-ink-2 no-underline transition hover:border-ol hover:text-ol">{label}</a>)}
      </nav>

      {/* Tableau de bord global : avancement du cours entier */}
      <section ref={dashboardRef} id="tableau-de-bord" className="formateur-overview mb-8 scroll-mt-24">
        <Card className="formateur-overview-card">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="mt-0 mb-0 font-sans text-lg">Avancement du cours</h2>
            <span className="font-mono text-sm tabular-nums text-ink-muted">
              {progress.coursePercent} % du cours maîtrisé
            </span>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-line">
            <div
              className="h-full bg-ol transition-[width] duration-300"
              style={{ width: `${progress.coursePercent}%` }}
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MiniStat
              label="Chapitres couverts"
              value={`${progress.chaptersCovered} / 9`}
              detail={`${progress.chaptersMastered} maîtrisé${progress.chaptersMastered > 1 ? "s" : ""}`}
            />
            <MiniStat
              label="Compétences maîtrisées"
              value={String(progress.skillsMastered)}
              detail={`sur ${SKILLS.length} compétences`}
            />
            <MiniStat
              label="Compétences fragiles"
              value={String(progress.skillsFragile)}
              detail={`${progress.skillsUnknown} à découvrir`}
            />
            <MiniStat
              label="Révisions dues"
              value={String(progress.dueToday)}
              detail={progress.dueToday > 0 ? "à faire aujourd'hui" : "rien de dû aujourd'hui"}
            />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {guidedActive && guidedProg ? (
              <Button onClick={resumeGuided}>
                Reprendre ma révision guidée (étape {guidedProg.done + 1}/{guidedProg.total})
              </Button>
            ) : (
              <Button onClick={launchGuided}>Lancer ma révision complète guidée</Button>
            )}
            <Button variant="ghost" onClick={() => scrollToElement(planRef.current)}>
              Voir le plan des 9 chapitres
            </Button>
          </div>
          <p className="mt-3 mb-0 text-sm text-ink-muted">
            La révision guidée enchaîne, pour les chapitres prioritaires : lecture ciblée de la
            section à retravailler, questions liées avec correction pédagogique, puis bilan. Tu
            peux la quitter et la reprendre plus tard : elle redémarre exactement où tu t'étais
            arrêté.
          </p>
        </Card>
      </section>

      {/* Séance guidée de révision complète */}
      {guided ? (
        <section ref={guidedRef} id="seance-guidee" className="formateur-guided-session mb-10 scroll-mt-24">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2
              ref={guidedHeadingRef}
              tabIndex={-1}
              className="mt-0 mb-0 scroll-mt-2 font-sans text-xl outline-none"
            >
              Révision complète guidée
            </h2>
            <Button
              variant="ghost"
              onClick={() => {
                setGuided(null);
                afterRender(() => scrollToElement(dashboardRef.current));
              }}
            >
              Abandonner la séance guidée
            </Button>
          </div>
          {guidedProg ? (
            <div className="mb-4">
              <div className="mb-1 flex items-baseline justify-between font-mono text-xs text-ink-muted">
                <span>
                  Étape {Math.min(guidedProg.done + 1, guidedProg.total)} / {guidedProg.total}
                </span>
                <span className="tabular-nums">{guidedProg.percent} %</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full bg-ol transition-[width] duration-300"
                  style={{ width: `${guidedProg.percent}%` }}
                />
              </div>
            </div>
          ) : null}

          {guided.finished ? (
            <Card>
              <h3 className="mt-0 mb-2 font-sans text-base">Révision guidée terminée</h3>
              <GuidedRecapList guided={guided} />
              <p className="mt-3 text-sm text-ink-muted">
                Ton plan a été recalculé avec ces réponses : les échéances de répétition espacée
                et les priorités de chapitres sont à jour.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button onClick={guidedFinishToPlan}>Voir mon plan mis à jour</Button>
                <Button variant="ghost" onClick={launchGuided}>
                  Nouvelle révision guidée
                </Button>
              </div>
            </Card>
          ) : guidedStep?.kind === "read" ? (
            <GuidedReadStep
              step={guidedStep}
              levelOverride={guidedLevel}
              onLevelChange={setGuidedLevel}
              onDone={() => guidedReadDone(guidedStep)}
            />
          ) : guidedStep?.kind === "question" ? (
            <PedagogyQuestion
              key={guidedStep.id}
              question={QUESTIONS.find((q) => q.id === guidedStep.questionId)!}
              index={Math.max(guidedQuestionIndex, 0)}
              total={guidedQuestionSteps.length}
              nextLabel={
                guidedQuestionIndex + 1 >= guidedQuestionSteps.length &&
                guided.stepIndex + 1 >= guided.steps.length - 1
                  ? "Voir le bilan"
                  : "Continuer"
              }
              onAnswer={guidedAnswer}
              onNext={guidedNext}
            />
          ) : guidedStep?.kind === "recap" ? (
            <Card>
              <h3 className="mt-0 mb-2 font-sans text-base">Bilan de la révision guidée</h3>
              <GuidedRecapList guided={guided} />
              <p className="mt-3 text-sm text-ink-muted">
                Les notions ratées reviendront vite (répétition espacée), les réussites tiendront
                plus longtemps. Ton plan ci-dessous tient déjà compte de ces réponses.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button onClick={guidedNext}>Terminer la séance guidée</Button>
              </div>
            </Card>
          ) : null}
        </section>
      ) : null}

      {!hasProfile && !session && !guidedActive ? (
        <Card className="mb-8">
          <h2 className="mt-0 mb-2 font-sans text-lg">Commencer par un diagnostic</h2>
          <p className="mt-0 text-sm text-ink-2">
            Le formateur ne te connaît pas encore. Fais le QCM complet ou une séance de diagnostic :
            chaque réponse alimentera ton profil de compétences, ton plan de révision et tes
            révisions espacées. Tu peux aussi lancer directement la révision guidée ci-dessus :
            elle commence par le premier chapitre.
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
        <section ref={sessionRef} id="seance" className="mb-10 scroll-mt-2">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2
              ref={sessionHeadingRef}
              tabIndex={-1}
              className="mt-0 mb-0 scroll-mt-2 font-sans text-xl outline-none"
            >
              {session.title}
            </h2>
            <Button variant="ghost" onClick={closeSession}>
              Quitter la séance
            </Button>
          </div>
          {session.finished ? (
            <SessionSummary
              answers={session.answers}
              onClose={closeSession}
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

      {/* Plan de révision complet des 9 chapitres */}
      <section ref={planRef} id="plan" className="formateur-plan mb-10 scroll-mt-24">
        <H3 id="competences">Plan de révision — les 9 chapitres</H3>
        <p className="-mt-1 mb-4 text-sm text-ink-muted">
          Ordre de travail conseillé par ton formateur : révisions dues et lacunes d'abord,
          chapitres non vus ensuite dans l'ordre du cours, chapitres maîtrisés en entretien. Chaque
          action te mène directement au bon endroit.
        </p>
        <div className="space-y-4">
          {coursePlan.map((chapterPlan) => (
            <ChapterPlanCard
              key={chapterPlan.slug}
              chapterPlan={chapterPlan}
              profile={profile}
              now={now}
              due={due}
              onStartAction={() => startChapterAction(chapterPlan)}
            />
          ))}
        </div>
      </section>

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
                hash={
                  coursePlan.find((p) => p.slug === plan.chapter)?.nextAction.sectionId
                }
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

          <H3 id="erreurs">Mes principales lacunes et erreurs fréquentes</H3>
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

          {errorsCount > 0 ? (
            <Card className="mt-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="mb-1 mt-0 font-sans text-base">Reprendre une erreur précise</h3>
                  <p className="m-0 text-xs text-ink-muted">Retrouve ta réponse, la correction et la confusion identifiée.</p>
                </div>
                <Button variant="ghost" onClick={() => startMode("errors", "Révision de mes erreurs", 8)}>Tout retravailler</Button>
              </div>
              <div className="space-y-3">
                {errorQuestionIds(profile).slice(0, 3).map((id) => {
                  const question = QUESTIONS.find((item) => item.id === id);
                  if (!question) return null;
                  const answer = [...profile.history].reverse().find((item) => item.questionId === id && !item.correct);
                  const misconception = answer ? getMisconception(id, answer.choice) : undefined;
                  return (
                    <div key={id} className="rounded-lg border border-line p-3">
                      <p className="mb-2 mt-0 text-sm font-semibold text-ink">{question.q}</p>
                      <p className="mb-1 mt-0 text-xs text-crit">Ta réponse : {answer ? question.choices[answer.choice] : "Réponse incorrecte enregistrée"}</p>
                      <p className="mb-2 mt-0 text-xs text-good">Réponse attendue : {question.choices[question.answer]}</p>
                      <p className="mb-0 mt-0 text-xs leading-relaxed text-ink-muted">{misconception?.feedback ?? question.why}</p>
                    </div>
                  );
                })}
              </div>
            </Card>
          ) : null}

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

          <H3 id="profil">Mon profil d'apprentissage</H3>
          <Card>
            <p className="mt-0 text-sm text-ink-2">
              Ton profil, ta progression de lecture et ta séance guidée sont stockés uniquement sur
              cet appareil. Exporte-les en JSON pour les sauvegarder ou les transférer, ou
              réinitialise tout pour repartir de zéro.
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

function ChapterPlanCard({
  chapterPlan,
  profile,
  now,
  due,
  onStartAction,
}: {
  chapterPlan: ChapterPlan;
  profile: ReturnType<typeof useLearnerStore.getState>["profile"];
  now: number;
  due: string[];
  onStartAction: () => void;
}) {
  const action = chapterPlan.nextAction;
  const isReadAction = action.kind === "read" || action.kind === "read-section";
  const secTitle = sectionTitle(chapterPlan.slug, action.sectionId);
  const cm = chapterMastery(profile, chapterPlan.slug, now);

  return (
    <Card>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-mono text-xs text-ol">#{chapterPlan.workRank}</span>
          <Link
            to="/chapitre/$slug"
            params={{ slug: chapterPlan.slug }}
            className="font-sans text-base font-semibold text-ink no-underline hover:text-ol"
          >
            {chapterPlan.num} · {chapterPlan.title}
          </Link>
          <Tag kind={statusTone(chapterPlan.status)}>
            {CHAPTER_STATUS_LABELS[chapterPlan.status]}
          </Tag>
          {chapterPlan.dueSkillIds.length > 0 ? (
            <Tag kind="ot">
              {chapterPlan.dueSkillIds.length} révision
              {chapterPlan.dueSkillIds.length > 1 ? "s" : ""} due
              {chapterPlan.dueSkillIds.length > 1 ? "s" : ""}
            </Tag>
          ) : null}
        </div>
        <span className="font-mono text-sm tabular-nums text-ink-muted">
          {cm == null ? "non évalué" : `${Math.round(cm)} %`}
        </span>
      </div>
      <p className="mt-1 mb-0 text-sm text-ink-muted">{chapterPlan.rationale}</p>
      <p className="mt-1 mb-0 font-mono text-[11px] text-ink-muted">
        {chapterPlan.evaluatedSkills}/{chapterPlan.totalSkills} compétences évaluées
        {chapterPlan.read ? " · chapitre lu" : ""}
      </p>

      <div className="mt-3 space-y-2.5">
        {skillsOfChapter(chapterPlan.slug).map((s) => {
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
                  className={cn("h-full", st.attempts === 0 ? "bg-line" : masteryTone(m))}
                  style={{ width: `${st.attempts === 0 ? 0 : m}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {isReadAction ? (
          <Link
            to="/chapitre/$slug"
            params={{ slug: chapterPlan.slug }}
            hash={action.sectionId}
            className={cn(buttonVariants(), "no-underline")}
          >
            {secTitle ? `Lire : ${secTitle}` : action.label}
          </Link>
        ) : (
          <Button onClick={onStartAction} disabled={action.questionIds.length === 0}>
            {action.label}
          </Button>
        )}
        <Link
          to="/chapitre/$slug"
          params={{ slug: chapterPlan.slug }}
          className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}
        >
          Ouvrir le chapitre
        </Link>
      </div>
    </Card>
  );
}

function GuidedReadStep({
  step,
  levelOverride,
  onLevelChange,
  onDone,
}: {
  step: GuidedStep;
  levelOverride: ExplanationLevel | null;
  onLevelChange: (level: ExplanationLevel | null) => void;
  onDone: () => void;
}) {
  const explanation = explanationForChapter(step.chapter);
  const level = levelOverride ?? step.level ?? "beginner";
  const chapter = CHAPTERS.find((c) => c.slug === step.chapter);
  const secTitle = sectionTitle(step.chapter, step.sectionId);
  const skillLabel = step.skillId ? SKILL_BY_ID[step.skillId]?.label : undefined;

  return (
    <Card>
      <p className="mt-0 font-mono text-xs tracking-widest text-ink-muted uppercase">
        Étape lecture — chapitre {chapter?.num} · {chapter?.title}
      </p>
      <h3 className="mt-1 mb-2 font-sans text-base">{step.title}</h3>
      {skillLabel ? (
        <p className="mt-0 text-sm text-ink-2">
          Compétence visée : <strong>{skillLabel}</strong>. Lis l'explication ci-dessous, puis
          ouvre la section du chapitre pour le détail complet, les formules et les exemples.
        </p>
      ) : null}
      {explanation ? (
        <div className="mt-3">
          <p className="mt-0 mb-2 font-sans text-sm font-semibold">{explanation.notion}</p>
          <div className="mb-3 flex flex-wrap gap-2">
            {(Object.keys(LEVEL_LABELS) as ExplanationLevel[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => onLevelChange(l)}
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
              onClick={() => onLevelChange(nextLevel(level))}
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
        <Link
          to="/chapitre/$slug"
          params={{ slug: step.chapter }}
          hash={step.sectionId}
          className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}
        >
          {secTitle ? `Ouvrir la section « ${secTitle} »` : "Ouvrir le chapitre"}
        </Link>
        <Button onClick={onDone}>J'ai lu — passer aux questions</Button>
      </div>
      <p className="mt-3 mb-0 text-xs text-ink-muted">
        Si tu ouvres le chapitre, un bandeau en haut de la page te permettra de valider la lecture
        et de revenir exactement à cette étape de ta séance guidée.
      </p>
    </Card>
  );
}

function GuidedRecapList({
  guided,
}: {
  guided: NonNullable<ReturnType<typeof useLearnerStore.getState>["course"]["guided"]>;
}) {
  const recap = guidedRecap(guided);
  const totalOk = recap.reduce((a, r) => a + r.ok, 0);
  const total = recap.reduce((a, r) => a + r.total, 0);
  if (total === 0) {
    return (
      <p className="mt-0 mb-0 text-sm text-ink-muted">
        Aucune question répondue dans cette séance guidée.
      </p>
    );
  }
  return (
    <div>
      <p className="mt-0 font-sans text-3xl font-semibold tabular-nums text-ol">
        {totalOk} / {total}
      </p>
      <div className="mt-3 space-y-2">
        {recap.map((r) => {
          const chapter = CHAPTERS.find((c) => c.slug === r.chapter);
          return (
            <div key={r.chapter} className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-ink-2">
                {chapter ? `${chapter.num} · ${chapter.title}` : r.chapter}
              </span>
              <span
                className={cn(
                  "font-mono tabular-nums",
                  r.ok === r.total ? "text-good" : "text-crit",
                )}
              >
                {r.ok}/{r.total}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MiniStat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-line bg-paper px-3 py-2.5">
      <p className="mt-0 mb-0.5 font-mono text-[11px] tracking-widest text-ink-muted uppercase">
        {label}
      </p>
      <p className="mt-0 mb-0 font-sans text-2xl font-semibold tabular-nums text-ol">{value}</p>
      <p className="mt-0 mb-0 text-xs text-ink-muted">{detail}</p>
    </div>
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
  const headingRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    afterRender(() => focusAndScroll(headingRef.current));
  }, []);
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
      <p
        ref={headingRef}
        tabIndex={-1}
        className="mt-0 scroll-mt-2 font-mono text-xs tracking-widest text-ink-muted uppercase outline-none"
      >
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
