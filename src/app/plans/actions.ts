"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { contentPlans } from "@/db/schema";

export async function createContentPlan(
  formData: FormData,
): Promise<void> {
  const rawTheme = formData.get("theme");
  const rawMemo = formData.get("memo");

  if (typeof rawTheme !== "string") {
    throw new Error("Invalid theme");
  }

  if (rawMemo !== null && typeof rawMemo !== "string") {
    throw new Error("Invalid memo");
  }

  const theme = rawTheme.trim();
  const memo = rawMemo?.trim() || null;

  if (theme.length === 0 || theme.length > 120) {
    throw new Error("Theme must be between 1 and 120 characters");
  }

  if (memo !== null && memo.length > 2000) {
    throw new Error("Memo must be 2000 characters or fewer");
  }

  await db.insert(contentPlans).values({
    theme,
    memo,
  });

  revalidatePath("/plans");
}