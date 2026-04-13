import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

const sectionColors: Record<string, { bg: string; icon: string; accent: string }> = {
  "Натуральні числа":              { bg: "bg-blue-50 border-blue-200",    icon: "🔢", accent: "text-blue-600" },
  "Додавання і віднімання":        { bg: "bg-green-50 border-green-200",  icon: "➕", accent: "text-green-600" },
  "Множення і ділення":            { bg: "bg-yellow-50 border-yellow-200",icon: "✖️", accent: "text-yellow-600" },
  "Дільники і кратні":             { bg: "bg-purple-50 border-purple-200",icon: "🔍", accent: "text-purple-600" },
  "Звичайні дроби":                { bg: "bg-pink-50 border-pink-200",    icon: "🍕", accent: "text-pink-600" },
  "Десяткові дроби":               { bg: "bg-orange-50 border-orange-200",icon: "📊", accent: "text-orange-600" },
  "Дії з десятковими дробами":     { bg: "bg-teal-50 border-teal-200",    icon: "🧮", accent: "text-teal-600" },
  "Відсотки":                      { bg: "bg-red-50 border-red-200",      icon: "💯", accent: "text-red-600" },
};

export default async function TrenazherPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = session.user.id as string;

  const topics = await prisma.topic.findMany({
    orderBy: { order: "asc" },
    include: { _count: { select: { exercises: true } } },
  });

  // Count correct answers per topic for this user
  const results = await prisma.exerciseResult.findMany({
    where: { userId, correct: true },
    include: { exercise: { select: { topicId: true } } },
  });
  const correctByTopic = new Map<number, number>();
  for (const r of results) {
    const tid = r.exercise.topicId;
    correctByTopic.set(tid, (correctByTopic.get(tid) ?? 0) + 1);
  }

  // Group topics by section
  const sections = new Map<string, typeof topics>();
  for (const t of topics) {
    const sec = t.section || "Інше";
    if (!sections.has(sec)) sections.set(sec, []);
    sections.get(sec)!.push(t);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/" className="text-blue-500 hover:text-blue-700 text-xl font-bold">←</Link>
        <span className="text-xl">🧮</span>
        <h1 className="text-xl font-bold text-slate-800">Тренажери</h1>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-8">
        {Array.from(sections.entries()).map(([sectionName, sTopics]) => {
          const style = sectionColors[sectionName] ?? { bg: "bg-slate-50 border-slate-200", icon: "📚", accent: "text-slate-600" };

          return (
            <section key={sectionName}>
              {/* Section header */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{style.icon}</span>
                <h2 className="text-base font-extrabold text-slate-700 uppercase tracking-wide">
                  {sectionName}
                </h2>
                <div className="flex-1 h-px bg-slate-200 ml-1" />
              </div>

              <div className="flex flex-col gap-2">
                {sTopics.map((topic) => {
                  const done = Math.min(correctByTopic.get(topic.id) ?? 0, topic._count.exercises);
                  const total = topic._count.exercises;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  const completed = pct >= 100;

                  return (
                    <Link
                      key={topic.id}
                      href={`/trenazher/${topic.id}`}
                      className={`
                        ${style.bg} border rounded-2xl px-4 py-3
                        flex items-center gap-3
                        hover:shadow-md transition-all active:scale-98
                      `}
                    >
                      <span className="text-2xl w-8 text-center">
                        {completed ? "✅" : "○"}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-800 text-sm leading-tight">
                            {topic.title}
                          </span>
                          <span className={`text-xs font-bold shrink-0 ${style.accent}`}>
                            {done}/{total}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 bg-white rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${completed ? "bg-green-400" : "bg-blue-400"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-slate-300 text-lg">›</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
