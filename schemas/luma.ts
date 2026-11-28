import { z } from "zod";

export const PolicyAnalyzeSchema = z.object({
  mode: z.enum(["text", "url"]),
  policyText: z.string().max(120000).optional(),
  policyUrl: z.string().url().max(500).optional(),
});

export const WebsiteInspectSchema = z.object({
  url: z
    .string()
    .trim()
    .min(3, "Enter a real website URL (e.g., https://mozilla.org)")
    .max(500),
});

export const BreachLookupSchema = z.object({
  query: z.string().trim().max(120).optional(),
  consented: z.literal(true, {
    message: "Please confirm consent before running a lookup.",
  }),
  email: z.string().email().optional(),
});

export const GuideRequestSchema = z.object({
  question: z
    .string()
    .trim()
    .min(2, "Please ask a question.")
    .max(1000, "Please keep questions concise (under 1000 characters)."),
  audienceMode: z.enum(["standard", "teen", "educator"]).default("standard"),
  contextTopic: z.string().max(120).optional(),
  aiConsent: z.boolean().default(false),
});

export const PreferencesUpdateSchema = z.object({
  displayName: z.string().trim().min(1).max(60),
  audienceMode: z.enum(["standard", "teen", "educator"]),
  goals: z.array(z.string().max(80)).max(10),
  interests: z.array(z.string().max(80)).max(12),
});
