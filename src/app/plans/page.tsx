import { desc } from "drizzle-orm";

import Link from "next/link";

import { db } from "@/db";
import { contentPlans } from "@/db/schema";

import { DeletePlanButton } from "./DeletePlanButton";
import { PlanForm } from "./PlanForm";

export const dynamic = "force-dynamic";

export default async function PlansPage() {
  const plans = await db
    .select()
    .from(contentPlans)
    .orderBy(desc(contentPlans.createdAt));

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">コンテンツ企画</h1>

      <PlanForm />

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

                <div className="mt-3 space-y-1 text-sm text-zinc-500">
                  <p>
                    作成：
                    <time dateTime={plan.createdAt.toISOString()}>
                      {plan.createdAt.toLocaleString("ja-JP", {
                        timeZone: "Asia/Tokyo",
                      })}
                    </time>
                  </p>

                  <p>
                    更新：
                    <time dateTime={plan.updatedAt.toISOString()}>
                      {plan.updatedAt.toLocaleString("ja-JP", {
                        timeZone: "Asia/Tokyo",
                      })}
                    </time>
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <Link
                    href={`/plans/${plan.id}/edit`}
                    className="rounded-lg border px-3 py-2 text-sm"
                  >
                    編集
                  </Link>

                  <DeletePlanButton id={plan.id} theme={plan.theme} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}