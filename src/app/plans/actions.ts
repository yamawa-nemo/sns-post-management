"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { contentPlans } from "@/db/schema";

export type CreateContentPlanState = {
  errors?: {
    theme?: string;
    memo?: string;
  };
  message?: string;
};

export async function createContentPlan(
  _previousState: CreateContentPlanState,
  formData: FormData,
): Promise<CreateContentPlanState> {
  const rawTheme = formData.get("theme");
  const rawMemo = formData.get("memo");

  const theme = typeof rawTheme === "string" ? rawTheme.trim() : "";
  const memo = typeof rawMemo === "string" ? rawMemo.trim() || null : null;

  const errors: CreateContentPlanState["errors"] = {};

  if (theme.length === 0) {
    errors.theme = "テーマは必須です";
  } else if (theme.length > 120) {
    errors.theme = "テーマは120文字以内で入力してください";
  }

  if (memo !== null && memo.length > 2000) {
    errors.memo = "メモは2000文字以内で入力してください";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  await db.insert(contentPlans).values({
    theme,
    memo,
  });

  revalidatePath("/plans");

  return {
    message: "コンテンツ企画を保存しました",
  };
}

export async function deleteContentPlan(formData: FormData): Promise<void> {
  const rawId = formData.get("id");

  if (typeof rawId !== "string" || rawId.length === 0) {
    throw new Error("Invalid content plan ID");
  }

  const deletePlans = await db
    .delete(contentPlans)
    .where(eq(contentPlans.id, rawId))
    .returning({ id: contentPlans.id });

  if (deletePlans.length === 0) {
    throw new Error("Content plan not found");
  }

  revalidatePath("/plans");
}
