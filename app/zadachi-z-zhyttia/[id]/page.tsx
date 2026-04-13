import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import LifeTaskGame from "@/components/LifeTaskGame";

export default async function LifeTaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  const userId = session.user.id as string;
  const taskId = parseInt(id);

  const task = await prisma.lifeTask.findUnique({
    where: { id: taskId },
    include: { questions: { orderBy: { order: "asc" } } },
  });
  if (!task) redirect("/zadachi-z-zhyttia");

  // Best previous score
  const bestResult = await prisma.taskResult.findFirst({
    where: { userId, lifeTaskId: taskId },
    orderBy: { score: "desc" },
  });

  // Navigation
  const allIds = await prisma.lifeTask.findMany({ select: { id: true }, orderBy: { id: "asc" } });
  const idx = allIds.findIndex((t) => t.id === taskId);
  const prevId = idx > 0 ? allIds[idx - 1].id : null;
  const nextId = idx < allIds.length - 1 ? allIds[idx + 1].id : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/zadachi-z-zhyttia" className="text-green-600 hover:text-green-800 text-xl font-bold">←</Link>
        <span className="text-xl">🌍</span>
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-bold text-slate-800 leading-tight truncate">{task.title}</h1>
          <p className="text-xs text-slate-400">{task.questions.length} питань</p>
        </div>
        {bestResult && (
          <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-700 shrink-0">
            Рекорд: {bestResult.score}/{task.questions.length}
          </span>
        )}
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        <LifeTaskGame
          taskId={task.id}
          context={task.context}
          questions={task.questions.map(({ answer: _, ...q }) => q)}
          totalQuestions={task.questions.length}
          prevId={prevId}
          nextId={nextId}
        />
      </main>
    </div>
  );
}
