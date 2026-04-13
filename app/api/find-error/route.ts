import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { findErrorId, stepId } = await req.json();
  const userId = session.user.id as string;

  const findError = await prisma.findError.findUnique({
    where: { id: findErrorId },
    include: { steps: true },
  });
  if (!findError) return Response.json({ error: "Not found" }, { status: 404 });

  const errorStep = findError.steps.find((s) => s.isError);
  const correct = errorStep?.id === stepId;

  // Save or update result
  const existing = await prisma.findErrorResult.findUnique({
    where: { userId_findErrorId: { userId, findErrorId } },
  });

  if (!existing) {
    await prisma.findErrorResult.create({
      data: { userId, findErrorId, solved: correct, attempts: 1 },
    });
  } else if (!existing.solved) {
    await prisma.findErrorResult.update({
      where: { userId_findErrorId: { userId, findErrorId } },
      data: { solved: correct || existing.solved, attempts: { increment: 1 } },
    });
  }

  return Response.json({
    correct,
    errorStepId: errorStep?.id,
    explanation: correct ? findError.explanation : null,
  });
}
