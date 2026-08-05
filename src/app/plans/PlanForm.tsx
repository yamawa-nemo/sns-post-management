"use client";

import { useActionState } from "react";

import {
  createContentPlan,
  type CreateContentPlanState,
} from "./actions";

const initialState: CreateContentPlanState = {};

export function PlanForm() {
  const [state, formAction, isPending] =
    useActionState(
      createContentPlan,
      initialState,
    );

  return (
    <form
      action={formAction}
      className="mt-8 flex flex-col gap-4 rounded-xl border p-6"
    >
      <label className="flex flex-col gap-2">
        <span className="font-medium">テーマ</span>

        <input
          type="text"
          name="theme"
          required
          maxLength={120}
          aria-invalid={Boolean(state.errors?.theme)}
          className="rounded-lg border px-3 py-2"
        />

        {state.errors?.theme && (
          <p className="text-sm text-red-600">
            {state.errors.theme}
          </p>
        )}
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-medium">メモ</span>

        <textarea
          name="memo"
          rows={4}
          maxLength={2000}
          aria-invalid={Boolean(state.errors?.memo)}
          className="rounded-lg border px-3 py-2"
        />

        {state.errors?.memo && (
          <p className="text-sm text-red-600">
            {state.errors.memo}
          </p>
        )}
      </label>

      {state.message && (
        <p className="text-sm text-green-700">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? "保存中..." : "保存"}
      </button>
    </form>
  );
}