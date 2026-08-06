"use client";

import { useState } from "react";

import { deleteContentPlan } from "./actions";

type DeletePlanButtonProps = {
  id: string;
  theme: string;
};

export function DeletePlanButton({ id, theme }: DeletePlanButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isConfirming) {
    return (
      <button
        type="button"
        onClick={() => setIsConfirming(true)}
        className="rounded-lg border border-red-300 px-3 py-2 text-sm text-red-700"
      >
        削除
      </button>
    );
  }

  return (
    <form action={deleteContentPlan}>
      <input type="hidden" name="id" value={id} />

      <p className="text-sm">「{theme}」を削除しますか？</p>

      <div className="mt-2 flex gap-2">
        <button
          type="button"
          onClick={() => setIsConfirming(false)}
          className="rounded-lg border px-3 py-2 text-sm"
        >
          キャンセル
        </button>

        <button
          type="submit"
          className="rounded-lg bg-red-700 px-3 py-2 text-sm text-white"
        >
          削除する
        </button>
      </div>
    </form>
  );
}
