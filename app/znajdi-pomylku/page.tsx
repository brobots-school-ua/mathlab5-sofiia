import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ZnajdiPomylkuPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = session.user.id as string;

  const tasks = await prisma.findError.findMany({
    include: {
      topic: { select: { title: true, section: true } },
      _count: { select: { steps: true } },
    },
    orderBy: { id: "asc" },
  });

  const results = await prisma.findErrorResult.findMany({
    where: { userId },
    select: { findErrorId: true, solved: true, attempts: true },
  });
  const resultMap = new Map(results.map((r) => [r.findErrorId, r]));

  const solvedCount = results.filter((r) => r.solved).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/" className="text-orange-500 hover:text-orange-700 text-xl font-bold">←</Link>
        <span className="text-xl">🔍</span>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Знайди помилку</h1>
          <p className="text-xs text-slate-400">Знайдено: {solvedCount} з {tasks.length}</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-3">
        <p className="text-slate-500 text-sm text-center mb-2">
          В кожному розв'язку є одна помилка. Знайди її!
        </p>

        {tasks.map((task) => {
          const result = resultMap.get(task.id);
          const solved = result?.solved ?? false;
          const attempted = !!result;

          return (
            <Link
              key={task.id}
              href={`/znajdi-pomylku/${task.id}`}
              className={`
                bg-white border-2 rounded-2xl px-4 py-3 flex items-center gap-3
                hover:shadow-md transition-all active:scale-98
                ${solved ? "border-green-300" : attempted ? "border-orange-200" : "border-slate-200"}
              `}
            >
              <span className="text-2xl w-8 text-center">
                {solved ? "✅" : attempted ? "🔄" : "🔍"}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm leading-tight">{task.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {task.topic.section} · {task.topic.title}
                </p>
              </div>
              {result && (
                <span className="text-xs text-slate-400 shrink-0">
                  {result.attempts} {result.attempts === 1 ? "спроба" : "спроби"}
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
