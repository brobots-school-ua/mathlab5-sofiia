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

  const { caseId, suspect } = await req.json();
  if (!caseId || !suspect) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const detCase = await prisma.detectiveCase.findUnique({ where: { id: caseId } });
  if (!detCase) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const correct = normalize(suspect) === normalize(detCase.finalAnswer);

  await prisma.detectiveProgress.upsert({
    where: { userId_caseId: { userId, caseId } },
    update: { solved: correct },
    create: { userId, caseId, solved: correct },
  });

  return NextResponse.json({ correct, answer: detCase.finalAnswer });
}
