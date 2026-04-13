import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function LifeTasksPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  const userId = session.user.id as string;

  const tasks = await prisma.lifeTask.findMany({
    include: { _count: { select: { questions: true } } },
    orderBy: { id: "asc" },
  });

  const results = await prisma.taskResult.findMany({
    where: { userId },
    select: { lifeTaskId: true, score: true },
  });

  // Keep only best score per task
  const bestScore: Record<number, number> = {};
  for (const r of results) {
    if (bestScore[r.lifeTaskId] === undefined || r.score > bestScore[r.lifeTaskId]) {
      bestScore[r.lifeTaskId] = r.score;
    }
  }

  const doneCount = Object.keys(bestScore).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/" className="text-green-600 hover:text-green-800 text-xl font-bold">←</Link>
        <span className="text-xl">🌍</span>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Задачі з життя</h1>
          <p className="text-xs text-slate-400">Виконано: {doneCount} з {tasks.length}</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-3">
        <p className="text-slate-500 text-sm text-center mb-2">
          Реальні ситуації — справжня математика!
        </p>

        {tasks.map((task) => {
          const score = bestScore[task.id];
          const attempted = score !== undefined;
          const perfect = score === task._count.questions;

          return (
            <Link
              key={task.id}
              href={`/zadachi-z-zhyttia/${task.id}`}
              className={`
                bg-white border-2 rounded-2xl px-4 py-3 flex items-center gap-3
                hover:shadow-md transition-all active:scale-98
                ${perfect ? "border-green-300" : attempted ? "border-yellow-200" : "border-slate-200"}
              `}
            >
              <span className="text-2xl w-8 text-center">
                {perfect ? "🌟" : attempted ? "📝" : "🌍"}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm leading-tight">{task.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{task._count.questions} питань</p>
              </div>
              {attempted && (
                <span className={`text-xs font-bold shrink-0 px-2 py-1 rounded-full ${perfect ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {score}/{task._count.questions}
                </span>
              )}
              <span className="text-slate-300 text-lg shrink-0">›</span>
            </Link>
          );
        })}
      </main>
    </div>
  );
}
