import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function DetectivePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  const userId = session.user.id as string;

  const cases = await prisma.detectiveCase.findMany({
    include: { _count: { select: { clues: true } } },
    orderBy: { id: "asc" },
  });

  const progresses = await prisma.detectiveProgress.findMany({
    where: { userId },
    select: { caseId: true, solved: true },
  });
  const progressMap = new Map(progresses.map((p) => [p.caseId, p]));

  const unlockedCounts = await prisma.detectiveUnlock.groupBy({
    by: ["clueId"],
    where: { userId },
  });
  const unlocksByCase: Record<number, number> = {};
  const clues = await prisma.detectiveClue.findMany({ select: { id: true, caseId: true } });
  for (const u of unlockedCounts) {
    const clue = clues.find((c) => c.id === u.clueId);
    if (clue) unlocksByCase[clue.caseId] = (unlocksByCase[clue.caseId] ?? 0) + 1;
  }

  const solvedCount = progresses.filter((p) => p.solved).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/" className="text-indigo-500 hover:text-indigo-700 text-xl font-bold">←</Link>
        <span className="text-xl">🕵️</span>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Детектив</h1>
          <p className="text-xs text-slate-400">Розгадано: {solvedCount} з {cases.length}</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-3">
        <p className="text-slate-500 text-sm text-center mb-2">
          Розв'язуй математичні задачі, збирай підказки і знаходь злочинця!
        </p>

        {cases.map((c) => {
          const progress = progressMap.get(c.id);
          const solved = progress?.solved ?? false;
          const unlocked = unlocksByCase[c.id] ?? 0;
          const total = c._count.clues;

          return (
            <Link
              key={c.id}
              href={`/detective/${c.id}`}
              className={`
                bg-white border-2 rounded-2xl px-4 py-4 flex items-center gap-3
                hover:shadow-md transition-all active:scale-98
                ${solved ? "border-green-300" : unlocked > 0 ? "border-indigo-200" : "border-slate-200"}
              `}
            >
              <span className="text-3xl w-10 text-center">{c.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm leading-tight">{c.title}</p>
                <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{c.description}</p>
                {/* Progress bar */}
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${solved ? "bg-green-400" : "bg-indigo-400"}`}
                      style={{ width: solved ? "100%" : `${(unlocked / total) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 shrink-0">
                    {solved ? "✅ Розгадано" : `${unlocked}/${total} підказок`}
                  </span>
                </div>
              </div>
              <span className="text-slate-300 text-lg shrink-0">›</span>
            </Link>
          );
        })}
      </main>
    </div>
  );
}
