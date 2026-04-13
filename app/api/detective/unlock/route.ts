import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

function normalize(s: string) {
  return s.toLowerCase().replace(/\s+/g, "").replace(",", ".");
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = session.user.id as string;

  const { clueId, answer } = await req.json();
  if (!clueId || answer === undefined) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const clue = await prisma.detectiveClue.findUnique({ where: { id: clueId } });
  if (!clue) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const correct = normalize(String(answer)) === normalize(clue.answer);
  if (!correct) {
    return NextResponse.json({ correct: false });
  }

  // Save unlock (ignore duplicate)
  await prisma.detectiveUnlock.upsert({
    where: { userId_clueId: { userId, clueId } },
    update: {},
    create: { userId, clueId },
  });

  return NextResponse.json({ correct: true, clueText: clue.clueText });
}
