import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

// Normalize answer for comparison: lowercase, remove spaces
function normalize(s: string) {
  return s.toLowerCase().replace(/\s+/g, "").replace(/,/g, ".");
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { exerciseId, answer } = await req.json();
  const userId = session.user.id as string;

  const exercise = await prisma.exercise.findUnique({ where: { id: exerciseId } });
  if (!exercise) return Response.json({ error: "Not found" }, { status: 404 });

  const correct = normalize(answer) === normalize(exercise.answer);

  // Save result
  await prisma.exerciseResult.create({
    data: { userId, exerciseId, correct, answer },
  });

  // Update daily streak
  await updateStreak(userId);

  // Check achievements
  const newAchievements = await checkAchievements(userId);

  return Response.json({
    correct,
    correctAnswer: exercise.answer,
    hint: exercise.hint,
    newAchievements,
  });
}

async function updateStreak(userId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const streak = await prisma.dailyStreak.findUnique({ where: { userId } });
  if (!streak) {
    await prisma.dailyStreak.create({ data: { userId, currentStreak: 1, maxStreak: 1, lastActiveDate: today } });
    return;
  }

  const last = streak.lastActiveDate ? new Date(streak.lastActiveDate) : null;
  if (last) last.setHours(0, 0, 0, 0);

  const todayMs = today.getTime();
  const lastMs = last?.getTime() ?? 0;

  if (lastMs === todayMs) return; // already counted today

  const yesterday = todayMs - 86400000;
  const newStreak = lastMs === yesterday ? streak.currentStreak + 1 : 1;
  const maxStreak = Math.max(newStreak, streak.maxStreak);

  await prisma.dailyStreak.update({
    where: { userId },
    data: { currentStreak: newStreak, maxStreak, lastActiveDate: today },
  });
}

async function checkAchievements(userId: string) {
  const unlocked: { icon: string; title: string }[] = [];

  async function unlock(code: string) {
    const achievement = await prisma.achievement.findUnique({ where: { code } });
    if (!achievement) return;
    const exists = await prisma.userAchievement.findUnique({
      where: { userId_achievementId: { userId, achievementId: achievement.id } },
    });
    if (!exists) {
      await prisma.userAchievement.create({
        data: { userId, achievementId: achievement.id },
      });
      unlocked.push({ icon: achievement.icon, title: achievement.title });
    }
  }

  // First step
  const totalResults = await prisma.exerciseResult.count({ where: { userId } });
  if (totalResults === 1) await unlock("first_step");
  if (totalResults >= 10) await unlock("exercises_10");
  if (totalResults >= 50) await unlock("exercises_50");
  if (totalResults >= 100) await unlock("exercises_100");

  // Streak
  const streak = await prisma.dailyStreak.findUnique({ where: { userId } });
  if (streak) {
    if (streak.currentStreak >= 3) await unlock("streak_3");
    if (streak.currentStreak >= 5) await unlock("streak_5");
    if (streak.currentStreak >= 7) await unlock("streak_7");
    if (streak.currentStreak >= 30) await unlock("streak_30");
  }

  return unlocked;
}
