import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import FindErrorGame from "@/components/FindErrorGame";

export default async function FindErrorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = session.user.id as string;
  const taskId = parseInt(id);

  const task = await prisma.findError.findUnique({
    where: { id: taskId },
    include: {
      steps: { orderBy: { order: "asc" } },
      topic: { select: { title: true, section: true } },
    },
  });
  if (!task) redirect("/znajdi-pomylku");

  const result = await prisma.findErrorResult.findUnique({
    where: { userId_findErrorId: { userId, findErrorId: taskId } },
  });

  // Find adjacent task IDs for navigation
  const allIds = await prisma.findError.findMany({ select: { id: true }, orderBy: { id: "asc" } });
  const currentIdx = allIds.findIndex((t) => t.id === taskId);
  const prevId = currentIdx > 0 ? allIds[currentIdx - 1].id : null;
  const nextId = currentIdx < allIds.length - 1 ? allIds[currentIdx + 1].id : null;

  // Hide isError from client
  const stepsForClient = task.steps.map(({ isError: _, ...s }) => s);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/znajdi-pomylku" className="text-orange-500 hover:text-orange-700 text-xl font-bold">←</Link>
        <span className="text-xl">🔍</span>
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-bold text-slate-800 leading-tight truncate">{task.title}</h1>
          <p className="text-xs text-slate-400">{task.topic.section} · {task.topic.title}</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        <FindErrorGame
          taskId={task.id}
          problem={task.problem}
          steps={stepsForClient}
          explanation={task.explanation}
          alreadySolved={result?.solved ?? false}
          prevId={prevId}
          nextId={nextId}
        />
      </main>
    </div>
  );
}
