import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

function normalize(s: string) {
  return s.toLowerCase().trim().replace(/\s+/g, " ").replace(",", ".");
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = session.user.id as string;

  const { lifeTaskId, answers } = await req.json();
  // answers: Record<questionId, userAnswer>
  if (!lifeTaskId || !answers) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const questions = await prisma.lifeQuestion.findMany({
    where: { lifeTaskId },
    orderBy: { order: "asc" },
  });

  const results: Record<number, boolean> = {};
  let score = 0;
  for (const q of questions) {
    const userAnswer = answers[q.id] ?? "";
    const correct = normalize(String(userAnswer)) === normalize(q.answer);
    results[q.id] = correct;
    if (correct) score++;
  }

  // Save or update result (keep best score)
  const existing = await prisma.taskResult.findFirst({
    where: { userId, lifeTaskId },
    orderBy: { createdAt: "desc" },
  });

  if (!existing || score > existing.score) {
    await prisma.taskResult.create({
      data: { userId, lifeTaskId, score },
    });
  }

  return NextResponse.json({ results, score, total: questions.length });
}
