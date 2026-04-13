import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DetectiveGame from "@/components/DetectiveGame";

export default async function DetectiveCasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  const userId = session.user.id as string;
  const caseId = parseInt(id);

  const detCase = await prisma.detectiveCase.findUnique({
    where: { id: caseId },
    include: { clues: { orderBy: { order: "asc" } } },
  });
  if (!detCase) redirect("/detective");

  const progress = await prisma.detectiveProgress.findUnique({
    where: { userId_caseId: { userId, caseId } },
  });

  const unlocks = await prisma.detectiveUnlock.findMany({
    where: { userId, clue: { caseId } },
    select: { clueId: true },
  });
  const unlockedIds = new Set(unlocks.map((u) => u.clueId));

  // Navigation
  const allIds = await prisma.detectiveCase.findMany({ select: { id: true }, orderBy: { id: "asc" } });
  const idx = allIds.findIndex((c) => c.id === caseId);
  const prevId = idx > 0 ? allIds[idx - 1].id : null;
  const nextId = idx < allIds.length - 1 ? allIds[idx + 1].id : null;

  // Don't expose correct answers to client
  const cluesForClient = detCase.clues.map(({ answer: _, ...cl }) => ({
    ...cl,
    unlocked: unlockedIds.has(cl.id),
  }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/detective" className="text-indigo-500 hover:text-indigo-700 text-xl font-bold">←</Link>
        <span className="text-xl">{detCase.emoji}</span>
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-bold text-slate-800 leading-tight truncate">{detCase.title}</h1>
          <p className="text-xs text-slate-400">{unlockedIds.size}/{detCase.clues.length} підказок відкрито</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        <DetectiveGame
          caseId={detCase.id}
          description={detCase.description}
          clues={cluesForClient}
          finalQuestion={detCase.finalQuestion}
          suspects={detCase.suspects}
          alreadySolved={progress?.solved ?? false}
          correctAnswer={progress?.solved ? detCase.finalAnswer : null}
          prevId={prevId}
          nextId={nextId}
        />
      </main>
    </div>
  );
}
