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
import { MISCONCEPTIONS, getMisconception } from "@/lib/pedagogy/misconceptions";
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

function ProgressBar({ value, muted = false }: { value: number; muted?: boolean }) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div
      className="h-2 overflow-hidden rounded-full bg-line"
      role="progressbar"
      aria-valuenow={Math.round(safe)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-300", muted ? "bg-line-strong" : masteryTone(safe))}
        style={{ width: `${safe}%` }}
      />
    </div>
  );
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
  const mastery = Math.round(globalMastery(profile, now));

  function startSession(title: string, questions: Question[]) {
    if (questions.length === 0) return;
    setSession({ title, questions, index: 0, answers: [], finished: false });
    setLevelOverride(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
    setImportMessage(importProfile(text) ? "Profil importé." : "Fichier non reconnu : import annulé.");
  }

  return (
    <article className="formateur-page mx-auto max-w-6xl pb-10">
      <header className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-ol-soft px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ol">
            <span className="size-1.5 rounded-full bg-ol" /> Formateur UT2 · 100 % local
          </span>
          <h1 className="mb-1 font-sans text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Mon espace de formation
          </h1>
          <p className="m-0 max-w-2xl text-sm text-ink-muted md:text-base">
            Comprends tes résultats, cible tes difficultés et progresse à ton rythme. Tes données restent sur cet appareil.
          </p>
        </div>
        {hasProfile ? (
          <div className="rounded-xl border border-line bg-paper-card px-4 py-3 sm:min-w-44">
            <p className="m-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">Maîtrise estimée</p>
            <p className="m-0 font-sans text-3xl font-semibold tabular-nums text-ol">{mastery}<span className="text-base"> %</span></p>
          </div>
        ) : null}
      </header>

      <nav aria-label="Navigation du formateur" className="formateur-nav mb-6 flex gap-2 overflow-x-auto pb-2">
        {[
          ["#accueil", "Vue d'ensemble"],
          ["#competences", "Compétences"],
          ["#erreurs", "Mes erreurs"],
          ["#profil", "Mon profil"],
        ].map(([href, label]) => (
          <a key={href} href={href} className="shrink-0 rounded-full border border-line-strong bg-paper-card px-4 py-2 font-sans text-xs font-semibold text-ink-2 no-underline transition hover:border-ol hover:text-ol">
            {label}
          </a>
        ))}
      </nav>

      {session ? (
        <section className="mb-8 scroll-mt-24" aria-label="Séance en cours">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="m-0 font-mono text-[10px] uppercase tracking-widest text-ol">Apprentissage en cours</p>
              <h2 className="m-0 font-sans text-xl">{session.title}</h2>
            </div>
            <Button variant="ghost" onClick={() => setSession(null)}>Quitter la séance</Button>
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
              nextLabel={session.index + 1 >= session.questions.length ? "Voir le bilan" : "Question suivante"}
              onAnswer={handleAnswer}
              onNext={nextInSession}
            />
          )}
        </section>
      ) : null}

      {!hasProfile && !session ? (
        <Card className="mb-8 border border-ol/30">
          <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <Tag kind="ol">Première étape</Tag>
              <h2 className="mb-2 mt-3 font-sans text-xl">Construisons ton profil de compétences</h2>
              <p className="m-0 max-w-2xl text-sm text-ink-muted">
                Le formateur n'a pas encore assez de réponses pour identifier tes points forts. Un diagnostic de quelques questions permettra de personnaliser tes prochaines séances.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
              <Button onClick={() => startMode("adaptive", "Séance de diagnostic", 8)}>Lancer le diagnostic</Button>
              <Link to="/quiz" className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}>QCM complet · 28 questions</Link>
            </div>
          </div>
        </Card>
      ) : null}

      {hasProfile ? (
        <>
          <section id="accueil" className="scroll-mt-24">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="m-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">Ton tableau de bord</p>
                <h2 className="m-0 font-sans text-xl">Ta prochaine étape</h2>
              </div>
              <Tag kind={due.length > 0 ? "ot" : "ol"}>{due.length > 0 ? `${due.length} révisions dues` : "À jour"}</Tag>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
              <StatCard label="Maîtrise globale" value={`${mastery} %`} note="Estimation actuelle" />
              <StatCard label="Compétences évaluées" value={`${coverage(profile)} %`} note="Couverture du référentiel" />
              <StatCard label="Révisions à faire" value={String(due.length)} note="Selon les échéances" />
              <StatCard label="Réponses données" value={String(profile.history.length)} note="Depuis cet appareil" />
            </div>

            <Card className="mb-5 overflow-hidden border border-ol/30">
              <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <Tag kind="ol">Séance recommandée</Tag>
                    <span className="font-mono text-xs text-ink-muted">Environ 10–15 min</span>
                  </div>
                  <h3 className="mb-2 mt-0 font-sans text-xl md:text-2xl">{plan.skillLabel}</h3>
                  <p className="mb-4 mt-0 max-w-2xl text-sm leading-relaxed text-ink-2">{plan.rationale}</p>
                  {explanation ? (
                    <div className="rounded-xl bg-paper px-4 py-3">
                      <p className="mb-2 mt-0 font-sans text-sm font-semibold">{explanation.notion}</p>
                      <p className="m-0 text-sm leading-relaxed text-ink-muted">{explanation.explanations[level]}</p>
                    </div>
                  ) : null}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button onClick={startPlanned}>Commencer ma séance</Button>
                    <Link to="/chapitre/$slug" params={{ slug: plan.chapter }} className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}>Relire le chapitre</Link>
                  </div>
                </div>
                <aside className="rounded-xl bg-paper p-4">
                  <p className="mb-3 mt-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">Adapter l'explication</p>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {(Object.keys(LEVEL_LABELS) as ExplanationLevel[]).map((l) => (
                      <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevelOverride(l)} className={cn("min-h-10 rounded-full border px-3 text-xs font-semibold transition", level === l ? "border-ol bg-ol-soft text-ol" : "border-line-strong bg-paper-card text-ink-muted hover:border-ol")}>
                        {LEVEL_LABELS[l]}
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={() => setLevelOverride(nextLevel(level))} className="text-left text-sm font-semibold text-ol underline-offset-4 hover:underline">
                    Explique-moi autrement →
                  </button>
                  {explanation ? (
                    <ul className="mb-0 mt-4 space-y-2 border-t border-line pt-3 pl-4 text-xs text-ink-muted">
                      {explanation.objectives.slice(0, 3).map((objective) => <li key={objective}>{objective}</li>)}
                    </ul>
                  ) : null}
                </aside>
              </div>
            </Card>

            <div className="mb-8 grid gap-3 md:grid-cols-3">
              <ActionCard title="Reprendre mes erreurs" detail={errorsCount > 0 ? `${errorsCount} question(s) à retravailler avec leur correction.` : "Aucune erreur enregistrée. Continue à t'entraîner."} disabled={errorsCount === 0} onClick={() => startMode("errors", "Reprise de mes erreurs", 8)} />
              <ActionCard title="Révisions espacées" detail={due.length > 0 ? `${due.length} compétence(s) à revoir maintenant.` : "Aucune révision arrivée à échéance."} disabled={due.length === 0} onClick={() => startMode("due", "Révisions espacées", 8)} />
              <ActionCard title="Aller plus loin" detail="Des questions plus exigeantes pour consolider tes acquis." onClick={() => startMode("harder", "Défi : approfondir", 6)} />
            </div>
          </section>

          <section id="competences" className="mb-8 scroll-mt-24">
            <div className="mb-3">
              <p className="m-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">Suivi pédagogique</p>
              <h2 className="m-0 font-sans text-xl">Progression par compétence</h2>
              <p className="mb-0 mt-1 text-sm text-ink-muted">Les compétences non évaluées restent distinctes des compétences maîtrisées.</p>
            </div>
            <div className="mb-4 grid gap-3 md:grid-cols-2">
              <Card>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="m-0 font-sans text-base">Points forts</h3>
                  <Tag kind="ol">{acquired.length} acquise(s)</Tag>
                </div>
                {acquired.length === 0 ? <p className="m-0 text-sm text-ink-muted">Les compétences maîtrisées apparaîtront ici après plusieurs réussites.</p> : (
                  <ul className="m-0 space-y-1 pl-4 text-sm text-ink-2">{acquired.slice(0, 4).map((s) => <li key={s.id}>{s.label}</li>)}</ul>
                )}
              </Card>
              <Card>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="m-0 font-sans text-base">À renforcer</h3>
                  <Tag kind="ot">{toWork.length} à revoir</Tag>
                </div>
                {toWork.length === 0 ? <p className="m-0 text-sm text-ink-muted">Aucune compétence évaluée sous 50 %.</p> : (
                  <ul className="m-0 space-y-1 pl-4 text-sm text-ink-2">{toWork.slice(0, 4).map((s) => <li key={s.id}>{s.label}</li>)}</ul>
                )}
              </Card>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              {CHAPTERS.map((chapter) => {
                const chapterScore = chapterMastery(profile, chapter.slug, now);
                return (
                  <Card key={chapter.slug}>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div>
                        <p className="m-0 font-mono text-[10px] uppercase tracking-wider text-ink-muted">Chapitre {chapter.num}</p>
                        <Link to="/chapitre/$slug" params={{ slug: chapter.slug }} className="font-sans text-base font-semibold text-ink no-underline hover:text-ol">{chapter.title}</Link>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-ink-muted">{chapterScore == null ? "—" : `${Math.round(chapterScore)} %`}</span>
                    </div>
                    <div className="space-y-4">
                      {skillsOfChapter(chapter.slug).map((skill) => {
                        const state = skillState(profile, skill.id);
                        const score = skillMastery(profile, skill.id, now);
                        const isDue = due.includes(skill.id);
                        return (
                          <div key={skill.id}>
                            <div className="mb-1.5 flex items-start justify-between gap-3 text-sm">
                              <span className="leading-snug text-ink-2">{skill.label}{isDue ? <span className="ml-2 inline-block"><Tag kind="ot">À réviser</Tag></span> : null}</span>
                              <span className="shrink-0 font-mono text-xs tabular-nums text-ink-muted">{state.attempts === 0 ? "Non évalué" : `${Math.round(score)} %`}</span>
                            </div>
                            <ProgressBar value={state.attempts === 0 ? 0 : score} muted={state.attempts === 0} />
                            {state.attempts > 0 ? <p className="mb-0 mt-1 text-[11px] text-ink-muted">{state.successes}/{state.attempts} réponses correctes</p> : null}
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>

          <section id="erreurs" className="mb-8 scroll-mt-24">
            <div className="mb-3">
              <p className="m-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">Apprendre de ses réponses</p>
              <h2 className="m-0 font-sans text-xl">Carnet d'erreurs</h2>
              <p className="mb-0 mt-1 text-sm text-ink-muted">Une erreur devient utile lorsqu'on comprend pourquoi elle s'est produite et qu'on la retravaille.</p>
            </div>
            <div className="grid gap-3 lg:grid-cols-[0.8fr_1.2fr]">
              <Card>
                <p className="m-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">Questions déjà ratées</p>
                <p className="mb-1 mt-2 font-sans text-4xl font-semibold tabular-nums text-crit">{errorsCount}</p>
                <p className="mb-4 mt-0 text-sm text-ink-muted">Questions distinctes enregistrées dans ton historique.</p>
                <Button disabled={errorsCount === 0} onClick={() => startMode("errors", "Reprise de mes erreurs", 8)}>Retravailler mes erreurs</Button>
              </Card>
              <Card>
                <h3 className="mb-3 mt-0 font-sans text-base">Confusions les plus fréquentes</h3>
                {topErrors.length === 0 ? <p className="m-0 text-sm text-ink-muted">Les confusions pédagogiques détectées apparaîtront après tes premières réponses incorrectes.</p> : (
                  <ul className="m-0 list-none space-y-3 p-0">
                    {topErrors.map((error) => (
                      <li key={error.id} className="flex items-start justify-between gap-3 border-b border-line pb-2 last:border-0 last:pb-0">
                        <span className="text-sm text-ink-2">{MISCONCEPTION_LABEL[error.id] ?? error.id}</span>
                        <Tag kind="ot">× {error.count}</Tag>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>
            {errorsCount > 0 ? (
              <Card className="mt-3">
                <h3 className="mb-3 mt-0 font-sans text-base">Exemples à revoir</h3>
                <div className="space-y-3">
                  {errorQuestionIds(profile).slice(0, 4).map((id) => {
                    const question = QUESTIONS.find((item) => item.id === id);
                    if (!question) return null;
                    const entry = [...profile.history].reverse().find((item) => item.questionId === id && !item.correct);
                    const misconception = entry ? getMisconception(id, entry.choice) : undefined;
                    return (
                      <div key={id} className="rounded-lg border border-line p-3">
                        <p className="mb-2 mt-0 text-sm font-semibold text-ink">{question.q}</p>
                        <p className="mb-1 mt-0 text-xs text-crit">Ta réponse : {entry ? question.choices[entry.choice] : "Réponse incorrecte enregistrée"}</p>
                        <p className="mb-2 mt-0 text-xs text-good">Réponse attendue : {question.choices[question.answer]}</p>
                        {misconception ? <p className="mb-0 mt-0 text-xs text-ink-muted">{misconception.feedback}</p> : <p className="mb-0 mt-0 text-xs text-ink-muted">{question.why}</p>}
                      </div>
                    );
                  })}
                </div>
              </Card>
            ) : null}
          </section>

          <section id="profil" className="scroll-mt-24">
            <div className="mb-3">
              <p className="m-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">Données personnelles</p>
              <h2 className="m-0 font-sans text-xl">Mon profil d'apprentissage</h2>
            </div>
            <Card>
              <p className="mb-4 mt-0 max-w-3xl text-sm text-ink-muted">Ton historique pédagogique est conservé localement sur cet appareil. Exporte régulièrement ton profil JSON pour le sauvegarder ou le transférer vers un autre appareil.</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="ghost" onClick={downloadExport}>Exporter mon profil</Button>
                <Button variant="ghost" onClick={() => fileInput.current?.click()}>Importer un profil</Button>
                <input ref={fileInput} type="file" accept="application/json" className="hidden" aria-label="Importer un profil apprenant au format JSON" onChange={(event) => { const file = event.target.files?.[0]; if (file) void handleImport(file); event.target.value = ""; }} />
                {confirmReset ? (
                  <>
                    <Button variant="ghost" onClick={() => { resetProfile(); setConfirmReset(false); setSession(null); }}>Confirmer la réinitialisation</Button>
                    <Button variant="ghost" onClick={() => setConfirmReset(false)}>Annuler</Button>
                  </>
                ) : <Button variant="ghost" onClick={() => setConfirmReset(true)}>Réinitialiser mon profil</Button>}
              </div>
              {importMessage ? <p role="status" className="mb-0 mt-3 text-sm text-ink-2">{importMessage}</p> : null}
            </Card>
          </section>
        </>
      ) : null}
    </article>
  );
}

function StatCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <Card className="min-w-0">
      <p className="mb-1 mt-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">{label}</p>
      <p className="mb-1 mt-0 font-sans text-2xl font-semibold tabular-nums text-ol md:text-3xl">{value}</p>
      <p className="m-0 text-[11px] leading-snug text-ink-muted">{note}</p>
    </Card>
  );
}

function ActionCard({ title, detail, disabled, onClick }: { title: string; detail: string; disabled?: boolean; onClick: () => void }) {
  return (
    <Card className="flex h-full flex-col">
      <h3 className="mb-1 mt-0 font-sans text-base">{title}</h3>
      <p className="mb-4 mt-0 flex-1 text-sm text-ink-muted">{detail}</p>
      <Button className="w-full sm:w-auto" disabled={disabled} onClick={onClick}>Lancer</Button>
    </Card>
  );
}

function SessionSummary({ answers, onClose, onRestart }: { answers: AnsweredInfo[]; onClose: () => void; onRestart: () => void }) {
  const bySkill = useMemo(() => {
    const map = new Map<string, { ok: number; total: number }>();
    for (const answer of answers) {
      for (const skillId of taggingOf(answer.question.id).skills) {
        const current = map.get(skillId) ?? { ok: 0, total: 0 };
        current.total += 1;
        if (answer.correct) current.ok += 1;
        map.set(skillId, current);
      }
    }
    return [...map.entries()];
  }, [answers]);
  const score = answers.filter((answer) => answer.correct).length;
  return (
    <div className="rounded-[var(--radius-lg)] bg-paper-card p-6 shadow-[var(--shadow-border)] md:p-8">
      <p className="m-0 font-mono text-xs uppercase tracking-widest text-ink-muted">Bilan de séance</p>
      <p className="mb-2 mt-2 font-sans text-4xl font-semibold tabular-nums text-ol">{score} / {answers.length}</p>
      <ProgressBar value={answers.length ? (score / answers.length) * 100 : 0} />
      <div className="mt-5 space-y-2">
        {bySkill.map(([skillId, result]) => (
          <div key={skillId} className="flex items-baseline justify-between gap-3 text-sm">
            <span className="text-ink-2">{SKILL_BY_ID[skillId]?.label ?? skillId}</span>
            <span className={cn("font-mono tabular-nums", result.ok === result.total ? "text-good" : "text-crit")}>{result.ok}/{result.total}</span>
          </div>
        ))}
      </div>
      <p className="mb-0 mt-5 text-sm text-ink-muted">Ton profil et tes prochaines révisions ont été mis à jour : les notions ratées reviendront plus vite, les réussites seront espacées progressivement.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={onClose}>Retour au tableau de bord</Button>
        <Button variant="ghost" onClick={onRestart}>Refaire la séance</Button>
      </div>
    </div>
  );
}
