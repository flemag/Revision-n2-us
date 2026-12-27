import { createFileRoute, Link, notFound, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ChapterHead } from "@/components/content";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { CHAPTER_CONTENT } from "@/content/registry";
import { CHAPTERS, findNav } from "@/lib/nav";
import {
  advanceGuided,
  currentGuidedStep,
  guidedProgress,
  isGuidedResumable,
  sectionTitle,
} from "@/lib/pedagogy/course-plan";
import { useLearnerStore } from "@/lib/pedagogy/learner-store";
import { afterRender, scrollToHash, scrollToElement } from "@/lib/scroll";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chapitre/$slug")({
  component: ChapterPage,
});

function ChapterPage() {
  const { slug } = Route.useParams();
  const item = findNav(slug);
  const Body = CHAPTER_CONTENT[slug];
  const hash = useLocation({ select: (s) => s.hash });
  const navigate = useNavigate();
  const topRef = useRef<HTMLDivElement>(null);
  const course = useLearnerStore((s) => s.course);
  const markSectionRead = useLearnerStore((s) => s.markSectionRead);
  const setGuided = useLearnerStore((s) => s.setGuided);
  const reviewed = useAppStore((s) => !!s.reviewed[slug]);
  const toggleReviewed = useAppStore((s) => s.toggleReviewed);

  const guided = course.guided;
  const guidedStep = isGuidedResumable(guided) ? currentGuidedStep(guided) : undefined;
  const inGuidedRead =
    guidedStep?.kind === "read" && guidedStep.chapter === slug ? guidedStep : undefined;
  const guidedProg = guided ? guidedProgress(guided) : null;

  /* Lien profond : défile jusqu'à la section visée (le routeur le fait
     aussi via la restauration de scroll ; ce filet couvre les arrivées
     où le contenu se stabilise après le premier rendu). */
  useEffect(() => {
    if (!hash) return;
    afterRender(() => {
      scrollToHash(hash);
    });
  }, [hash, slug]);

  if (!item || !Body) throw notFound();

  const chapterIndex = CHAPTERS.findIndex((c) => c.slug === slug);
  const prev = chapterIndex > 0 ? CHAPTERS[chapterIndex - 1] : undefined;
  const next =
    chapterIndex >= 0 && chapterIndex < CHAPTERS.length - 1
      ? CHAPTERS[chapterIndex + 1]
      : undefined;

  function validateGuidedRead() {
    if (!guided || !inGuidedRead) return;
    markSectionRead(slug, inGuidedRead.sectionId);
    if (!reviewed) toggleReviewed(slug);
    setGuided(advanceGuided(guided, Date.now()));
    void navigate({ to: "/formateur", hash: "seance-guidee" });
  }

  function markRead() {
    markSectionRead(slug, hash || undefined);
    if (!reviewed) toggleReviewed(slug);
  }

  return (
    <article>
      <div ref={topRef} className="scroll-mt-2" />
      {inGuidedRead && guidedProg ? (
        <div className="mb-6 rounded-[var(--radius-md)] border-l-[3px] border-ol bg-ol-soft px-4 py-3">
          <p className="mt-0 mb-1 font-sans text-sm font-semibold text-ol">
            Séance guidée — étape {guidedProg.done + 1}/{guidedProg.total} : lecture
          </p>
          <p className="mt-0 text-sm text-ink-2">
            Tu es dans ta révision complète guidée. Lis
            {inGuidedRead.sectionId
              ? ` la section « ${sectionTitle(slug, inGuidedRead.sectionId)} »`
              : " ce chapitre"}
            , puis valide pour passer aux questions liées : tu reviendras exactement à ton étape
            dans le formateur.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={validateGuidedRead}>J'ai lu — reprendre ma séance</Button>
            <Link
              to="/formateur"
              hash="seance-guidee"
              className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}
            >
              Retourner au formateur sans valider
            </Link>
          </div>
        </div>
      ) : null}

      <ChapterHead item={item} />
      <Body />

      <footer className="mt-12 border-t border-line pt-6">
        <div className="flex flex-wrap gap-2">
          <Button variant="ghost" onClick={markRead}>
            {reviewed ? "Chapitre marqué comme lu" : "Marquer ce chapitre comme lu"}
          </Button>
          <Link
            to="/formateur"
            hash={guidedStep ? "seance-guidee" : "plan"}
            className={cn(buttonVariants({ variant: "ghost" }), "no-underline")}
          >
            {guidedStep ? "Reprendre ma séance guidée" : "Retour à mon formateur"}
          </Link>
          <Button variant="ghost" onClick={() => scrollToElement(topRef.current)}>
            Haut du chapitre
          </Button>
        </div>
        <nav
          aria-label="Chapitres précédent et suivant"
          className="mt-5 grid gap-3 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              to="/chapitre/$slug"
              params={{ slug: prev.slug }}
              className="rounded-[var(--radius-md)] bg-paper-card p-4 no-underline shadow-[var(--shadow-border)]"
            >
              <span className="font-mono text-xs text-ink-muted">← Chapitre précédent</span>
              <span className="mt-1 block font-sans text-base font-semibold text-ink">
                {prev.num} · {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/chapitre/$slug"
              params={{ slug: next.slug }}
              className="rounded-[var(--radius-md)] bg-paper-card p-4 text-right no-underline shadow-[var(--shadow-border)]"
            >
              <span className="font-mono text-xs text-ink-muted">Chapitre suivant →</span>
              <span className="mt-1 block font-sans text-base font-semibold text-ink">
                {next.num} · {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </footer>
    </article>
  );
}
