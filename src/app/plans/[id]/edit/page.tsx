import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

import { db } from "@/db";
import { contentPlans } from "@/db/schema";

import { EditPlanForm } from "@/app/plans/EditPlanForm";

type EditPlanPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditPlanPage({ params }: EditPlanPageProps) {
  const { id } = await params;

  const matchingPlans = await db
    .select()
    .from(contentPlans)
    .where(eq(contentPlans.id, id))
    .limit(1);

  const plan = matchingPlans[0];

  if (!plan) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">コンテンツ企画を編集</h1>

      <EditPlanForm id={plan.id} theme={plan.theme} memo={plan.memo} />
    </main>
  );
}
