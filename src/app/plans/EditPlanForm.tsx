"use client";

import { useActionState } from "react";

import { updateContentPlan, type UpdateContentPlanState } from "./actions";

type EditPlanFormProps = {
  id: string;
  theme: string;
  memo: string | null;
};

const initialState: UpdateContentPlanState = {};

export function EditPlanForm({ id, theme, memo }: EditPlanFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateContentPlan,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="mt-8 flex flex-col gap-4 rounded-xl border p-6"
    >
      <input type="hidden" name="id" value={id} />

      <label className="flex flex-col gap-2">
        <span className="font-medium">テーマ</span>

        <input
          type="text"
          name="theme"
          defaultValue={theme}
          required
          maxLength={120}
          aria-invalid={Boolean(state.errors?.theme)}
          className="rounded-lg border px-3 py-2"
        />

        {state.errors?.theme && (
          <p className="text-sm text-red-600">{state.errors.theme}</p>
        )}
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-medium">メモ</span>

        <textarea
          name="memo"
          defaultValue={memo ?? ""}
          rows={4}
          maxLength={2000}
          aria-invalid={Boolean(state.errors?.memo)}
          className="rounded-lg border px-3 py-2"
        />

        {state.errors?.memo && (
          <p className="text-sm text-red-600">{state.errors.memo}</p>
        )}
      </label>

      {state.message && (
        <p className="text-sm text-green-700">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? "更新中..." : "更新する"}
      </button>
    </form>
  );
}
