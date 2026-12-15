/**
 * Placement d'écran : utilitaires de défilement et de focus.
 *
 * Objectif (retour d'usage du 2026-12-15) : après chaque action, l'écran doit
 * se placer là où l'utilisateur doit travailler — haut de la question,
 * retour pédagogique visible, retour à la séance là où on l'avait quittée.
 * Les défilements animés respectent `prefers-reduced-motion`.
 */

/** Décalage sous l'en-tête fixe mobile (h-14 = 56 px) + respiration. */
export const MOBILE_HEADER_OFFSET = 72;
/** Décalage sur desktop (pas d'en-tête fixe, sommaire latéral). */
export const DESKTOP_OFFSET = 24;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? "auto" : "smooth";
}

/** Décalage haut courant selon la largeur d'écran (en-tête mobile < lg). */
export function currentTopOffset(): number {
  if (typeof window === "undefined") return DESKTOP_OFFSET;
  return window.innerWidth < 1024 ? MOBILE_HEADER_OFFSET : DESKTOP_OFFSET;
}

export type RectLike = { top: number; bottom: number };

/**
 * Un élément est-il déjà visible dans la zone utile (sous l'en-tête fixe) ?
 * Fonction pure, testée unitairement.
 */
export function isRectVisible(
  rect: RectLike,
  viewportHeight: number,
  topOffset: number,
): boolean {
  return rect.top >= topOffset && rect.bottom <= viewportHeight;
}

/**
 * Position de défilement (scrollY) qui place le haut de l'élément juste
 * sous l'en-tête fixe. Fonction pure, testée unitairement.
 */
export function computeScrollTop(rectTop: number, scrollY: number, topOffset: number): number {
  return Math.max(0, Math.round(rectTop + scrollY - topOffset));
}

function scrollWindowTo(top: number) {
  window.scrollTo({ top, left: 0, behavior: scrollBehavior() });
}

/**
 * Amène le haut de l'élément dans la zone utile, sous l'en-tête fixe.
 * `extraOffset` dégage en plus la hauteur d'un en-tête de section situé
 * juste au-dessus de l'élément (titre de séance, compteur de question).
 */
export function scrollToElement(el: HTMLElement | null | undefined, extraOffset = 0) {
  if (!el || typeof window === "undefined") return;
  const rect = el.getBoundingClientRect();
  scrollWindowTo(computeScrollTop(rect.top, window.scrollY, currentTopOffset() + extraOffset));
}

/**
 * Amène l'élément dans le champ de vision seulement s'il n'y est pas déjà
 * (évite les sauts inutiles quand le retour pédagogique est déjà visible).
 */
export function scrollIntoViewIfNeeded(el: HTMLElement | null | undefined) {
  if (!el || typeof window === "undefined") return;
  const rect = el.getBoundingClientRect();
  if (isRectVisible(rect, window.innerHeight, currentTopOffset())) return;
  // Si l'élément est plus haut que la zone utile, on aligne son haut ;
  // sinon on le fait entrer par le bas sans cacher son début.
  if (rect.top < currentTopOffset() || rect.height > window.innerHeight - currentTopOffset()) {
    scrollWindowTo(computeScrollTop(rect.top, window.scrollY, currentTopOffset()));
  } else {
    const target = rect.bottom + window.scrollY - window.innerHeight + 16;
    scrollWindowTo(Math.max(0, Math.round(target)));
  }
}

/**
 * Défile vers l'élément et y déplace le focus (clavier / lecteur d'écran),
 * sans double défilement du navigateur.
 */
export function focusAndScroll(el: HTMLElement | null | undefined) {
  if (!el) return;
  scrollToElement(el);
  el.focus({ preventScroll: true });
}

/**
 * Après le rendu (double rAF), exécute l'action de placement. Laisse le DOM
 * se stabiliser (hauteurs, polices) avant de mesurer.
 */
export function afterRender(action: () => void) {
  if (typeof window === "undefined") return;
  requestAnimationFrame(() => requestAnimationFrame(action));
}

/** Fait défiler jusqu'à l'ancre `#id` si elle existe dans la page. */
export function scrollToHash(hash: string): boolean {
  if (typeof document === "undefined" || !hash) return false;
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  focusAndScroll(el);
  return true;
}
