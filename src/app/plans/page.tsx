import { desc } from "drizzle-orm";

import { db } from "@/db";
import { contentPlans } from "@/db/schema";

import { createContentPlan } from "./actions";

export const dynamic = "force-dynamic";

export default async function PlansPage() {
  const plans = await db
    .select()
    .from(contentPlans)
    .orderBy(desc(contentPlans.createdAt));

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">コンテンツ企画</h1>

      <form
        action={createContentPlan}
        className="mt-8 flex flex-col gap-4 rounded-xl border p-6"
      >
        <label className="flex flex-col gap-2">
          <span className="font-medium">テーマ</span>
          <input
            type="text"
            name="theme"
            required
            maxLength={120}
            className="rounded-lg border px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-medium">メモ</span>
          <textarea
            name="memo"
            rows={4}
            maxLength={2000}
            className="rounded-lg border px-3 py-2"
          />
        </label>

        <button
          type="submit"
          className="rounded-lg bg-black px-4 py-2 text-white"
        >
          保存
        </button>
      </form>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">登録済み企画</h2>

        {plans.length === 0 ? (
          <p className="mt-4 text-zinc-500">まだ企画はありません。</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {plans.map((plan) => (
              <li key={plan.id} className="rounded-xl border p-5">
                <h3 className="font-semibold">{plan.theme}</h3>

                {plan.memo && (
                  <p className="mt-2 whitespace-pre-wrap text-zinc-600">
                    {plan.memo}
                  </p>
                )}

                <time className="mt-3 block text-sm text-zinc-500">
                  {plan.createdAt.toLocaleString("ja-JP", {
                    timeZone: "Asia/Tokyo",
                  })}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}