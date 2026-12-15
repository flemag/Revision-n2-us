/**
 * Persistance locale du profil apprenant et de la progression du cours
 * (zustand/persist, clé séparée). Tout reste sur l'appareil : aucun envoi
 * réseau. La séance guidée en cours est persistée pour être reprise là où
 * l'utilisateur s'était arrêté.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Question } from "@/lib/quiz-data";
import {
  emptyCourseProgress,
  sectionKey,
  type CourseProgress,
  type GuidedSessionState,
} from "./course-plan";
import {
  createEmptyProfile,
  recordAnswer as recordAnswerPure,
  type LearnerProfile,
} from "./engine";

type LearnerState = {
  profile: LearnerProfile;
  course: CourseProgress;
  recordAnswer: (question: Question, choice: number, durationMs?: number) => void;
  markChapterRead: (slug: string) => void;
  markSectionRead: (slug: string, sectionId?: string) => void;
  setGuided: (guided: GuidedSessionState | null) => void;
  resetProfile: () => void;
  exportProfile: () => string;
  importProfile: (json: string) => boolean;
};

function isValidProfile(value: unknown): value is LearnerProfile {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Partial<LearnerProfile>;
  return (
    p.version === 1 &&
    typeof p.createdAt === "number" &&
    typeof p.skills === "object" &&
    p.skills !== null &&
    Array.isArray(p.history)
  );
}

function isValidCourse(value: unknown): value is CourseProgress {
  if (typeof value !== "object" || value === null) return false;
  const c = value as Partial<CourseProgress>;
  return (
    typeof c.readChapters === "object" &&
    c.readChapters !== null &&
    typeof c.readSections === "object" &&
    c.readSections !== null &&
    (c.guided === null || typeof c.guided === "object")
  );
}

export const useLearnerStore = create<LearnerState>()(
  persist(
    (set, get) => ({
      profile: createEmptyProfile(Date.now()),
      course: emptyCourseProgress(),
      recordAnswer: (question, choice, durationMs) => {
        set({
          profile: recordAnswerPure(get().profile, question, choice, Date.now(), durationMs),
        });
      },
      markChapterRead: (slug) => {
        const course = get().course;
        if (course.readChapters[slug] != null) return;
        set({
          course: {
            ...course,
            readChapters: { ...course.readChapters, [slug]: Date.now() },
          },
        });
      },
      markSectionRead: (slug, sectionId) => {
        const course = get().course;
        const next: CourseProgress = {
          ...course,
          readChapters: { ...course.readChapters, [slug]: course.readChapters[slug] ?? Date.now() },
        };
        if (sectionId) {
          next.readSections = {
            ...course.readSections,
            [sectionKey(slug, sectionId)]: Date.now(),
          };
        }
        set({ course: next });
      },
      setGuided: (guided) => {
        set({ course: { ...get().course, guided } });
      },
      resetProfile: () => {
        set({ profile: createEmptyProfile(Date.now()), course: emptyCourseProgress() });
      },
      exportProfile: () =>
        JSON.stringify({ ...get().profile, course: get().course }, null, 2),
      importProfile: (json) => {
        try {
          const parsed: unknown = JSON.parse(json);
          if (!isValidProfile(parsed)) return false;
          const course = (parsed as { course?: unknown }).course;
          set({
            profile: parsed,
            course: isValidCourse(course) ? course : emptyCourseProgress(),
          });
          return true;
        } catch {
          return false;
        }
      },
    }),
    {
      name: "cahier-us-learner",
      partialize: (state) => ({ profile: state.profile, course: state.course }),
      // Anciennes données persistées (avant le plan de cours) : compléter
      // avec une progression vide plutôt que de perdre le profil.
      merge: (persisted, current) => {
        const p = persisted as Partial<LearnerState> | undefined;
        return {
          ...current,
          ...(p ?? {}),
          course: isValidCourse(p?.course) ? p.course : emptyCourseProgress(),
        };
      },
    },
  ),
);
