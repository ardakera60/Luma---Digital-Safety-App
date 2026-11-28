import type { LumaUserState } from "@/types/luma";

export const createEmptyLumaState = (): LumaUserState => {
  const baseline = "2026-11-27T00:00:00.000Z";
  return {
    profile: {
      displayName: "Personal Workspace",
      audienceMode: "standard",
      goals: [],
      interests: [],
      onboardingCompleted: false,
      createdAt: baseline,
      updatedAt: baseline,
    },
    consent: {
      analyticsOptIn: false,
      aiAssistantOptIn: true,
      breachCheckConsent: false,
      ageGroupConfirmed: "standard",
      acceptedAt: "",
    },
    footprintAnswers: {},
    reviewedFootprintCategories: [],
    radarAnswers: {},
    radarChecklistDone: [],
    completedProtectionActions: [],
    completedProtectionSubsteps: [],
    customProtectionTasks: [],
    completedLearningModules: [],
    completedSafetyScenarios: {},
    checkedRealityProfiles: {},
    inspectedDomains: [],
    exploredTopics: [],
    auditEvents: [],
  };
};
