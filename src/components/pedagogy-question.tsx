import { useEffect, useRef, useState } from "react";
import { Result, Tag } from "@/components/content";
import { Button } from "@/components/ui/button";
import { getMisconception } from "@/lib/pedagogy/misconceptions";
import { SKILL_BY_ID, taggingOf } from "@/lib/pedagogy/skills";
import { afterRender, scrollIntoViewIfNeeded, scrollToElement } from "@/lib/scroll";
import type { Question } from "@/lib/quiz-data";
import { cn } from "@/lib/utils";

export type AnsweredInfo = {
  question: Question;
  choice: number;
  correct: boolean;
};

/**
 * Carte question partagée (QCM et séances du formateur) : choix, correction
 * commentée et erreur pédagogique identifiée quand la réponse est fausse.
 * La durée de réponse est mesurée et transmise à onAnswer.
 *
 * Placement d'écran : après une réponse, le retour pédagogique est amené
 * dans le champ de vision (et reçoit le focus) ; à la question suivante,
 * l'écran revient en haut de la question pour que l'énoncé et les choix
 * soient visibles d'emblée.
 */
export function PedagogyQuestion({
  question,
  index,
  total,
  nextLabel,
  onAnswer,
  onNext,
}: {
  question: Question;
  index: number;
  total: number;
  nextLabel: string;
  onAnswer: (info: AnsweredInfo & { durationMs: number }) => void;
  onNext: () => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const startedAt = useRef<number>(Date.now());
  const firstRender = useRef(true);
  const cardRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const q = question;
  const tagging = taggingOf(q.id);
  const misconception =
    picked != null && picked !== q.answer ? getMisconception(q.id, picked) : undefined;

  useEffect(() => {
    setPicked(null);
    startedAt.current = Date.now();
    if (firstRender.current) {
      // Premier affichage : c'est la page (ou la séance) qui décide du
      // placement initial, pas la carte.
      firstRender.current = false;
      return;
    }
    // Question suivante : revenir en haut de la carte question (tags,
    // progression, énoncé et choix visibles), focus sur l'énoncé.
    afterRender(() => {
      // Dégager aussi l'en-tête de séance / le compteur situés au-dessus
      // de la carte, pour garder le contexte visible.
      scrollToElement(cardRef.current, 56);
      questionRef.current?.focus({ preventScroll: true });
    });
  }, [q.id]);

  useEffect(() => {
    if (picked == null) return;
    // Réponse donnée : amener le retour pédagogique dans le champ de
    // vision s'il est hors écran, et y déplacer le focus.
    afterRender(() => {
      const feedback = feedbackRef.current;
      if (!feedback) return;
      scrollIntoViewIfNeeded(feedback);
      feedback.focus({ preventScroll: true });
    });
  }, [picked]);

  function choose(n: number) {
    if (picked != null) return;
    setPicked(n);
    onAnswer({
      question: q,
      choice: n,
      correct: n === q.answer,
      durationMs: Date.now() - startedAt.current,
    });
  }

  return (
    <div
      ref={cardRef}
      className="scroll-mt-2 rounded-[var(--radius-lg)] bg-paper-card p-5 shadow-[var(--shadow-border)] md:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Tag>{q.chapter}</Tag>
        <Tag kind="ot">
          {tagging.difficulty === 1
            ? "Comprendre"
            : tagging.difficulty === 2
              ? "Appliquer"
              : "Analyser"}
        </Tag>
        {tagging.skills.map((id) => (
          <span key={id} className="font-mono text-[11px] text-ink-muted">
            {SKILL_BY_ID[id]?.label ?? id}
          </span>
        ))}
        <span className="ml-auto font-mono text-xs text-ink-muted">
          {index + 1} / {total}
        </span>
      </div>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-line">
        <div
          className="h-full bg-ol transition-[width] duration-300"
          style={{
            width: `${((index + (picked != null ? 1 : 0)) / total) * 100}%`,
          }}
        />
      </div>
      <h2
        ref={questionRef}
        tabIndex={-1}
        className="mt-1 mb-5 scroll-mt-2 font-sans text-xl leading-snug outline-none"
      >
        {q.q}
      </h2>
      <div className="grid gap-2">
        {q.choices.map((c, n) => {
          const show = picked != null;
          const good = n === q.answer;
          const bad = show && n === picked && !good;
          return (
            <button
              key={c}
              type="button"
              onClick={() => choose(n)}
              className={cn(
                "rounded-[var(--radius-md)] border px-4 py-3 text-left font-serif text-[0.95rem]",
                !show && "border-line-strong hover:border-ol",
                show && good && "border-good bg-good-soft text-good",
                bad && "border-crit bg-crit-soft text-crit",
                show && !good && !bad && "border-line text-ink-muted",
              )}
            >
              <span className="mr-2 font-mono text-xs">{String.fromCharCode(65 + n)}.</span>
              {c}
            </button>
          );
        })}
      </div>
      {picked != null ? (
        <div ref={feedbackRef} tabIndex={-1} aria-live="polite" className="mt-5 space-y-3 outline-none">
          {misconception ? (
            <div className="rounded-[var(--radius-md)] border-l-[3px] border-crit bg-crit-soft px-4 py-3 text-sm text-ink-2">
              <p className="mt-0 mb-1 font-sans font-semibold text-crit">
                Erreur identifiée : {misconception.label}
              </p>
              <p className="mt-0 mb-0">{misconception.feedback}</p>
              <p className="mt-2 mb-0 font-mono text-[11px] text-ink-muted">
                À retravailler :{" "}
                {misconception.reviewSkills.map((id) => SKILL_BY_ID[id]?.label ?? id).join(" · ")}
              </p>
            </div>
          ) : null}
          <div className="rounded-[var(--radius-md)] border-l-[3px] border-ol bg-ol-soft px-4 py-3 text-sm text-ink-2">
            {picked === q.answer ? (
              <Result>Correct</Result>
            ) : (
              <span className="font-sans font-semibold text-crit">Incorrect. </span>
            )}
            <p className="mt-2 mb-0">{q.why}</p>
          </div>
        </div>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-2">
        <Button onClick={onNext} disabled={picked == null}>
          {nextLabel}
        </Button>
      </div>
    </div>
  );
}
