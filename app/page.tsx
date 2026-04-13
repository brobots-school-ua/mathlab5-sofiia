import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import SignOutButton from "@/components/SignOutButton";

const sections = [
  {
    href: "/trenazher",
    emoji: "🧮",
    title: "Тренажери",
    description: "Тренуй навички по темах",
    bg: "bg-blue-500",
    hover: "hover:bg-blue-600",
    ring: "ring-blue-200",
  },
  {
    href: "/znajdi-pomylku",
    emoji: "🔍",
    title: "Знайди помилку",
    description: "Знайди де помилка в розв'язку",
    bg: "bg-orange-500",
    hover: "hover:bg-orange-600",
    ring: "ring-orange-200",
  },
  {
    href: "/detective",
    emoji: "🕵️",
    title: "Детектив",
    description: "Розгадуй справи, збирай підказки",
    bg: "bg-purple-600",
    hover: "hover:bg-purple-700",
    ring: "ring-purple-200",
  },
  {
    href: "/zadachi-z-zhyttia",
    emoji: "🌍",
    title: "Задачі з життя",
    description: "Реальні задачі з математики",
    bg: "bg-green-500",
    hover: "hover:bg-green-600",
    ring: "ring-green-200",
  },
];

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const userId = session.user.id as string;

  // Load streak and achievements count
  const streak = await prisma.dailyStreak.findUnique({ where: { userId } });
  const achievementsCount = await prisma.userAchievement.count({ where: { userId } });
  const quizCount = await prisma.quizResult.count({ where: { userId } });

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-slate-50">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📐</span>
          <span className="text-xl font-bold text-indigo-700">MathLab 5</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-600">
            Привіт, <strong>{session.user.name}</strong>! 👋
          </span>
          <SignOutButton />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Stats bar */}
        <div className="flex gap-4 mb-8 justify-center">
          <div className="bg-white rounded-2xl px-6 py-3 shadow text-center">
            <div className="text-2xl font-bold text-orange-500">
              🔥 {streak?.currentStreak ?? 0}
            </div>
            <div className="text-xs text-slate-500">днів поспіль</div>
          </div>
          <div className="bg-white rounded-2xl px-6 py-3 shadow text-center">
            <div className="text-2xl font-bold text-yellow-500">
              ⭐ {achievementsCount}
            </div>
            <div className="text-xs text-slate-500">досягнень</div>
          </div>
          <div className="bg-white rounded-2xl px-6 py-3 shadow text-center">
            <div className="text-2xl font-bold text-blue-500">
              ✅ {quizCount}
            </div>
            <div className="text-xs text-slate-500">квізів</div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-center text-slate-800 mb-2">
          Що будемо робити?
        </h1>
        <p className="text-center text-slate-500 mb-8 text-sm">
          Обери розділ і вперед!
        </p>

        {/* 4 big buttons */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`
                ${s.bg} ${s.hover} ${s.ring}
                text-white rounded-3xl p-6 shadow-lg
                flex flex-col items-center text-center gap-2
                transition-all duration-200 active:scale-95
                ring-4 ring-offset-2
              `}
            >
              <span className="text-5xl">{s.emoji}</span>
              <span className="text-xl font-bold">{s.title}</span>
              <span className="text-sm opacity-90">{s.description}</span>
            </Link>
          ))}
        </div>

        {/* Achievements link */}
        <div className="mt-6 text-center">
          <Link
            href="/achievements"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium text-sm"
          >
            🏆 Мої досягнення ({achievementsCount})
          </Link>
        </div>
      </main>
    </div>
  );
}
