import { z } from "zod";

export const troubleshootingInputSchema = z.object({
  product: z.enum(["ro", "cctv"]),
  problem: z.string().trim().min(10).max(1000),
});

export const troubleshootingResultSchema = z.object({
  service: z.enum([
    "RO Installation",
    "RO Repair",
    "RO Service / Filter Change",
    "CCTV Camera Installation",
    "CCTV Camera Repair",
    "DVR/NVR Setup",
    "Free Site Survey",
  ]),
  summary: z.string().min(1).max(180),
  reason: z.string().min(1).max(240),
  urgency: z.enum(["routine", "soon", "urgent"]),
  nextSteps: z.array(z.string().min(1).max(150)).min(2).max(4),
  followUpQuestions: z.array(z.string().min(1).max(120)).max(3),
  safetyNote: z.string().min(1).max(200),
});

export type TroubleshootingInput = z.infer<typeof troubleshootingInputSchema>;
export type TroubleshootingResult = z.infer<typeof troubleshootingResultSchema>;