/**
 * Persistance locale du profil apprenant (zustand/persist, clé séparée).
 * Le profil reste sur l'appareil : aucun envoi réseau.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Question } from "@/lib/quiz-data";
import {
  createEmptyProfile,
  recordAnswer as recordAnswerPure,
  type LearnerProfile,
} from "./engine";

type LearnerState = {
  profile: LearnerProfile;
  recordAnswer: (question: Question, choice: number, durationMs?: number) => void;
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

export const useLearnerStore = create<LearnerState>()(
  persist(
    (set, get) => ({
      profile: createEmptyProfile(Date.now()),
      recordAnswer: (question, choice, durationMs) => {
        set({
          profile: recordAnswerPure(get().profile, question, choice, Date.now(), durationMs),
        });
      },
      resetProfile: () => {
        set({ profile: createEmptyProfile(Date.now()) });
      },
      exportProfile: () => JSON.stringify(get().profile, null, 2),
      importProfile: (json) => {
        try {
          const parsed: unknown = JSON.parse(json);
          if (!isValidProfile(parsed)) return false;
          set({ profile: parsed });
          return true;
        } catch {
          return false;
        }
      },
    }),
    {
      name: "cahier-us-learner",
      partialize: (state) => ({ profile: state.profile }),
    },
  ),
);
