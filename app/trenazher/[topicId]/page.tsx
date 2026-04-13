import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ExerciseTrainer from "@/components/ExerciseTrainer";
import Link from "next/link";

export default async function TopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const id = parseInt(topicId);
  const topic = await prisma.topic.findUnique({ where: { id } });
  if (!topic) redirect("/trenazher");

  const exercises = await prisma.exercise.findMany({
    where: { topicId: id },
    orderBy: { order: "asc" },
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/trenazher" className="text-blue-500 hover:text-blue-700 text-xl">←</Link>
        <span className="text-xl">🧮</span>
        <div>
          <h1 className="text-lg font-bold text-slate-800 leading-tight">{topic.title}</h1>
          <p className="text-xs text-slate-400">{exercises.length} задач</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        <ExerciseTrainer exercises={exercises} topicTitle={topic.title} />
      </main>
    </div>
  );
}
