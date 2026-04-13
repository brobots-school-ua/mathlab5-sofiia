import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function TrenazherPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = session.user.id as string;

  // Load topics with exercise counts and user progress
  const topics = await prisma.topic.findMany({
    orderBy: { order: "asc" },
    include: {
      _count: { select: { exercises: true } },
    },
  });

  // Count correct answers per topic for this user
  const progress = await prisma.$queryRaw<{ topicId: number; correct: bigint }[]>`
    SELECT e."topicId", COUNT(*) as correct
    FROM "ExerciseResult" er
    JOIN "Exercise" e ON er."exerciseId" = e.id
    WHERE er."userId" = ${userId} AND er.correct = true
    GROUP BY e."topicId"
  `.catch(() => [] as { topicId: number; correct: bigint }[]);

  const progressMap = new Map(progress.map((p) => [p.topicId, Number(p.correct)]));

  const topicColors = [
    { bg: "bg-blue-100", border: "border-blue-300", icon: "🔢", accent: "text-blue-600" },
    { bg: "bg-green-100", border: "border-green-300", icon: "➕", accent: "text-green-600" },
    { bg: "bg-yellow-100", border: "border-yellow-300", icon: "✖️", accent: "text-yellow-600" },
    { bg: "bg-purple-100", border: "border-purple-300", icon: "🔍", accent: "text-purple-600" },
    { bg: "bg-pink-100", border: "border-pink-300", icon: "🍕", accent: "text-pink-600" },
    { bg: "bg-orange-100", border: "border-orange-300", icon: "📊", accent: "text-orange-600" },
    { bg: "bg-teal-100", border: "border-teal-300", icon: "🧮", accent: "text-teal-600" },
    { bg: "bg-red-100", border: "border-red-300", icon: "💯", accent: "text-red-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/" className="text-blue-500 hover:text-blue-700 text-xl">←</Link>
        <span className="text-xl">🧮</span>
        <h1 className="text-xl font-bold text-slate-800">Тренажери</h1>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <p className="text-slate-500 text-sm text-center mb-6">
          Обери тему і тренуйся!
        </p>
        <div className="flex flex-col gap-3">
          {topics.map((topic, i) => {
            const colors = topicColors[i % topicColors.length];
            const done = progressMap.get(topic.id) ?? 0;
            const total = topic._count.exercises;
            const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
            const completed = pct === 100;

            return (
              <Link
                key={topic.id}
                href={`/trenazher/${topic.id}`}
                className={`
                  ${colors.bg} ${colors.border}
                  border-2 rounded-2xl p-4 flex items-center gap-4
                  hover:shadow-md transition-all active:scale-98
                  ${completed ? "opacity-90" : ""}
                `}
              >
                <span className="text-3xl">{completed ? "✅" : colors.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">{topic.title}</span>
                    <span className={`text-sm font-medium ${colors.accent}`}>
                      {done}/{total}
                    </span>
                  </div>
                  {topic.description && (
                    <p className="text-xs text-slate-500 mt-0.5">{topic.description}</p>
                  )}
                  {/* Progress bar */}
                  <div className="mt-2 h-2 bg-white rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${completed ? "bg-green-400" : "bg-blue-400"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <span className="text-slate-400 text-lg">›</span>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
