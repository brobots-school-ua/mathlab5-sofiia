import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

// Group achievements by category for display
const CATEGORIES = [
  { label: "🔥 Стрік", codes: ["streak_3", "streak_5", "streak_7", "streak_30"] },
  { label: "🧮 Тренажери", codes: ["first_step", "exercises_10", "exercises_50", "exercises_100", "topic_done", "speed_5"] },
  { label: "🔍 Знайди помилку", codes: ["find_error_1", "find_error_10", "find_error_all"] },
  { label: "🕵️ Детектив", codes: ["detective_1", "detective_all"] },
  { label: "🌍 Задачі з життя", codes: ["life_task_1", "life_task_perfect", "life_task_all"] },
];

export default async function AchievementsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  const userId = session.user.id as string;

  const allAchievements = await prisma.achievement.findMany({ orderBy: { id: "asc" } });
  const userAchievements = await prisma.userAchievement.findMany({
    where: { userId },
    select: { achievementId: true, unlockedAt: true },
  });

  const unlockedMap = new Map(userAchievements.map((ua) => [ua.achievementId, ua.unlockedAt]));
  const achievementByCode = new Map(allAchievements.map((a) => [a.code, a]));

  const unlockedCount = userAchievements.length;
  const totalCount = allAchievements.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-slate-50">
      <header className="flex items-center gap-3 px-6 py-4 bg-white shadow-sm">
        <Link href="/" className="text-yellow-500 hover:text-yellow-700 text-xl font-bold">←</Link>
        <span className="text-xl">🏆</span>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-slate-800">Мої досягнення</h1>
          <p className="text-xs text-slate-400">Відкрито: {unlockedCount} з {totalCount}</p>
        </div>
      </header>

      {/* Progress bar */}
      <div className="max-w-2xl mx-auto px-4 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Прогрес</span>
              <span>{unlockedCount}/{totalCount}</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all"
                style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>
          <div className="text-3xl font-bold text-yellow-500">
            {Math.round((unlockedCount / totalCount) * 100)}%
          </div>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-6">
        {CATEGORIES.map((cat) => {
          const catAchievements = cat.codes
            .map((code) => achievementByCode.get(code))
            .filter(Boolean) as typeof allAchievements;

          if (catAchievements.length === 0) return null;

          return (
            <div key={cat.label}>
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">
                {cat.label}
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {catAchievements.map((achievement) => {
                  const unlocked = unlockedMap.has(achievement.id);
                  const unlockedAt = unlockedMap.get(achievement.id);

                  return (
                    <div
                      key={achievement.id}
                      className={`
                        rounded-2xl p-4 flex flex-col items-center text-center gap-2 border-2 transition-all
                        ${unlocked
                          ? "bg-white border-yellow-200 shadow-sm"
                          : "bg-slate-100 border-slate-200"}
                      `}
                    >
                      {/* Icon */}
                      <div className={`
                        text-4xl w-16 h-16 rounded-full flex items-center justify-center
                        ${unlocked
                          ? "bg-gradient-to-br from-yellow-100 to-orange-100 shadow-inner"
                          : "bg-slate-200 grayscale opacity-40"}
                      `}>
                        {unlocked ? achievement.icon : "🔒"}
                      </div>

                      {/* Title */}
                      <p className={`text-sm font-bold leading-tight ${unlocked ? "text-slate-800" : "text-slate-400"}`}>
                        {unlocked ? achievement.title : "???"}
                      </p>

                      {/* Description */}
                      <p className={`text-xs leading-snug ${unlocked ? "text-slate-500" : "text-slate-400"}`}>
                        {achievement.description}
                      </p>

                      {/* Unlocked date */}
                      {unlocked && unlockedAt && (
                        <p className="text-xs text-yellow-500 font-medium">
                          {new Date(unlockedAt).toLocaleDateString("uk-UA", { day: "numeric", month: "short" })}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
