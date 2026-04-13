"use client";

import { useState, useRef, useEffect } from "react";

type Exercise = {
  id: number;
  question: string;
  answer: string;
  hint: string | null;
  order: number;
};

type Props = {
  exercises: Exercise[];
  topicTitle: string;
};

type State = "idle" | "correct" | "wrong" | "hint";

export default function ExerciseTrainer({ exercises, topicTitle }: Props) {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [state, setState] = useState<State>("idle");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [hint, setHint] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [newAchievements, setNewAchievements] = useState<{ icon: string; title: string }[]>([]);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const exercise = exercises[index];

  useEffect(() => {
    if (state === "idle") inputRef.current?.focus();
  }, [state, index]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || state !== "idle") return;

    const res = await fetch("/api/exercises/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exerciseId: exercise.id, answer: input.trim() }),
    });
    const data = await res.json();

    setCorrectAnswer(data.correctAnswer);
    setHint(data.hint);
    setScore((s) => ({
      correct: s.correct + (data.correct ? 1 : 0),
      total: s.total + 1,
    }));
    setState(data.correct ? "correct" : "wrong");

    if (data.newAchievements?.length > 0) {
      setNewAchievements(data.newAchievements);
    }
  }

  function handleNext() {
    if (index + 1 >= exercises.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setInput("");
      setState("idle");
      setNewAchievements([]);
    }
  }

  function handleRestart() {
    setIndex(0);
    setInput("");
    setState("idle");
    setScore({ correct: 0, total: 0 });
    setFinished(false);
    setNewAchievements([]);
  }

  // ─── Finished screen ──────────────────────────────────────
  if (finished) {
    const pct = Math.round((score.correct / score.total) * 100);
    const emoji = pct === 100 ? "🏆" : pct >= 80 ? "🌟" : pct >= 60 ? "👍" : "💪";
    const msg =
      pct === 100 ? "Ідеально! Всі правильно!" :
      pct >= 80 ? "Відмінний результат!" :
      pct >= 60 ? "Непогано, але є куди рости!" :
      "Тренуйся ще, у тебе вийде!";

    return (
      <div className="text-center py-8">
        <div className="text-7xl mb-4">{emoji}</div>
        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">{msg}</h2>
        <div className="text-5xl font-bold text-blue-600 mb-1">{pct}%</div>
        <p className="text-slate-500 mb-6">
          Правильно: {score.correct} з {score.total}
        </p>

        {/* Score bar */}
        <div className="h-4 bg-slate-200 rounded-full overflow-hidden mb-6 mx-4">
          <div
            className={`h-full rounded-full transition-all ${pct >= 80 ? "bg-green-400" : pct >= 60 ? "bg-yellow-400" : "bg-red-400"}`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={handleRestart}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl transition-colors"
          >
            🔄 Ще раз
          </button>
          <a
            href="/trenazher"
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 px-6 rounded-xl transition-colors"
          >
            ← Теми
          </a>
        </div>
      </div>
    );
  }

  // ─── Exercise card ─────────────────────────────────────────
  return (
    <div className="flex flex-col gap-4">
      {/* Progress */}
      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>Задача {index + 1} з {exercises.length}</span>
        <span className="text-green-600 font-medium">✓ {score.correct}</span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-400 rounded-full transition-all"
          style={{ width: `${((index) / exercises.length) * 100}%` }}
        />
      </div>

      {/* Card */}
      <div
        className={`
          bg-white rounded-3xl shadow-lg p-6 transition-all
          ${state === "correct" ? "ring-4 ring-green-300" : ""}
          ${state === "wrong" ? "ring-4 ring-red-300" : ""}
        `}
      >
        <p className="text-lg font-bold text-slate-800 text-center leading-snug mb-6">
          {exercise.question}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={state !== "idle"}
            placeholder="Твоя відповідь..."
            className={`
              w-full text-center text-xl font-bold py-3 px-4
              border-2 rounded-2xl outline-none transition-colors
              ${state === "correct" ? "border-green-400 bg-green-50 text-green-700" : ""}
              ${state === "wrong" ? "border-red-400 bg-red-50 text-red-700" : ""}
              ${state === "idle" ? "border-slate-200 focus:border-blue-400" : ""}
            `}
          />

          {state === "idle" && (
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-2xl text-lg transition-colors"
            >
              Відповісти ✓
            </button>
          )}
        </form>

        {/* Feedback */}
        {state === "correct" && (
          <div className="mt-4 text-center">
            <p className="text-2xl font-extrabold text-green-600">Правильно! 🎉</p>
          </div>
        )}

        {state === "wrong" && (
          <div className="mt-4 text-center flex flex-col gap-2">
            <p className="text-xl font-bold text-red-500">Не вірно 😕</p>
            <p className="text-slate-600">
              Правильна відповідь: <strong className="text-green-700">{correctAnswer}</strong>
            </p>
            {hint && (
              <p className="text-sm text-slate-500 bg-yellow-50 rounded-xl px-3 py-2">
                💡 {hint}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Next button */}
      {state !== "idle" && (
        <button
          onClick={handleNext}
          className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 rounded-2xl text-lg transition-colors"
        >
          {index + 1 >= exercises.length ? "Завершити 🏁" : "Далі →"}
        </button>
      )}

      {/* New achievements popup */}
      {newAchievements.length > 0 && (
        <div className="fixed bottom-6 left-0 right-0 flex flex-col items-center gap-2 px-4">
          {newAchievements.map((a) => (
            <div
              key={a.title}
              className="bg-yellow-400 text-slate-800 font-bold px-5 py-3 rounded-2xl shadow-lg text-center animate-bounce"
            >
              {a.icon} Нове досягнення: {a.title}!
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
