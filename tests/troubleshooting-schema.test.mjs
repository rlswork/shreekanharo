import { describe, expect, test } from "bun:test";
import { troubleshootingInputSchema } from "../src/lib/troubleshooting-schema.ts";

describe("troubleshooting input", () => {
  test("accepts RO purifier and CCTV descriptions", () => {
    expect(troubleshootingInputSchema.safeParse({ product: "ro", problem: "Water flow is very slow" }).success).toBe(true);
    expect(troubleshootingInputSchema.safeParse({ product: "cctv", problem: "One camera shows a black screen" }).success).toBe(true);
  });

  test("rejects other products and descriptions outside the supported length", () => {
    expect(troubleshootingInputSchema.safeParse({ product: "plumbing", problem: "A pipe is leaking" }).success).toBe(false);
    expect(troubleshootingInputSchema.safeParse({ product: "ro", problem: "short" }).success).toBe(false);
    expect(troubleshootingInputSchema.safeParse({ product: "cctv", problem: "x".repeat(1001) }).success).toBe(false);
  });
});