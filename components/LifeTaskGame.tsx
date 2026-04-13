"use client";

import { useState } from "react";
import Link from "next/link";

type Question = {
  id: number;
  order: number;
  text: string;
  hint: string | null;
};

type Props = {
  taskId: number;
  context: string;
  questions: Question[];
  totalQuestions: number;
  prevId: number | null;
  nextId: number | null;
};

type ResultState = "correct" | "wrong" | null;

export default function LifeTaskGame({
  taskId, context, questions, totalQuestions, prevId, nextId,
}: Props) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});
  const [results, setResults] = useState<Record<number, ResultState>>({});
  const [score, setScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = questions.every((q) => (answers[q.id] ?? "").trim() !== "");

  async function handleSubmit() {
    if (loading) return;
    setLoading(true);

    const res = await fetch("/api/life-tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lifeTaskId: taskId, answers }),
    });
    const data = await res.json();
    setLoading(false);

    const newResults: Record<number, ResultState> = {};
    for (const [qId, correct] of Object.entries(data.results)) {
      newResults[parseInt(qId)] = correct ? "correct" : "wrong";
    }
    setResults(newResults);
    setScore(data.score);
    setSubmitted(true);
  }

  function handleReset() {
    setAnswers({});
    setResults({});
    setScore(null);
    setSubmitted(false);
    setShowHints({});
  }

  const perfect = score === totalQuestions;

  return (
    <div className="flex flex-col gap-4">
      {/* Context block */}
      <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-green-400">
        <p className="text-xs font-semibold text-green-600 uppercase mb-1">Умова</p>
        <p className="text-slate-800 text-sm leading-relaxed">{context}</p>
      </div>

      {/* Questions */}
      <div className="flex flex-col gap-3">
        {questions.map((q, idx) => {
          const result = results[q.id];
          const isCorrect = result === "correct";
          const isWrong = result === "wrong";

          return (
            <div
              key={q.id}
              className={`
                bg-white rounded-2xl border-2 p-4 transition-all
                ${isCorrect ? "border-green-300" : isWrong ? "border-red-200" : "border-slate-200"}
              `}
            >
              <div className="flex items-start gap-3 mb-3">
                <span className={`
                  shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mt-0.5
                  ${isCorrect ? "bg-green-400 text-white" : isWrong ? "bg-red-300 text-white" : "bg-slate-100 text-slate-500"}
                `}>
                  {isCorrect ? "✓" : isWrong ? "✗" : idx + 1}
                </span>
                <p className="text-sm text-slate-700 leading-relaxed flex-1">{q.text}</p>
              </div>

              {/* Hint toggle */}
              {!submitted && q.hint && (
                <div className="mb-2 ml-9">
                  <button
                    className="text-xs text-green-500 hover:text-green-700 underline"
                    onClick={() => setShowHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  >
                    {showHints[q.id] ? "Сховати підказку" : "💡 Підказка"}
                  </button>
                  {showHints[q.id] && (
                    <p className="text-xs text-green-700 bg-green-50 rounded-xl px-3 py-2 mt-1">{q.hint}</p>
                  )}
                </div>
              )}

              {/* Input */}
              <div className="ml-9">
                <input
                  type="text"
                  disabled={submitted}
                  className={`
                    w-full border-2 rounded-xl px-3 py-2 text-sm focus:outline-none transition-colors
                    ${isCorrect ? "border-green-300 bg-green-50 text-green-800"
                      : isWrong ? "border-red-200 bg-red-50 text-red-700"
                      : "border-slate-200 focus:border-green-400"}
                    ${submitted ? "cursor-default" : ""}
                  `}
                  placeholder="Твоя відповідь..."
                  value={answers[q.id] ?? ""}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  onKeyDown={(e) => e.key === "Enter" && !submitted && allAnswered && handleSubmit()}
                />
                {isWrong && submitted && (
                  <p className="text-xs text-red-400 mt-1">Неправильно. Спробуй ще раз!</p>
                )}
                {isCorrect && (
                  <p className="text-xs text-green-500 mt-1">Правильно! 🎉</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit / Result */}
      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={!allAnswered || loading}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-3 rounded-2xl transition-colors text-sm"
        >
          {loading ? "Перевіряємо..." : !allAnswered ? "Дай відповідь на всі питання" : "✅ Перевірити відповіді"}
        </button>
      ) : (
        <div className={`rounded-2xl p-4 text-center ${perfect ? "bg-green-50 border-2 border-green-300" : "bg-yellow-50 border-2 border-yellow-200"}`}>
          <p className="text-3xl mb-1">{perfect ? "🌟" : score! > 0 ? "👍" : "😅"}</p>
          <p className="font-bold text-lg text-slate-800">
            {score} з {totalQuestions} правильно
          </p>
          {perfect
            ? <p className="text-green-600 text-sm mt-1">Чудово! Всі відповіді правильні!</p>
            : <p className="text-yellow-700 text-sm mt-1">Непогано! Спробуй виправити помилки.</p>
          }
          {!perfect && (
            <button
              onClick={handleReset}
              className="mt-3 text-sm text-yellow-700 underline hover:text-yellow-900"
            >
              Спробувати ще раз
            </button>
          )}
        </div>
      )}

      {/* Navigation */}
      {submitted && (
        <div className="flex gap-3">
          {prevId && (
            <Link
              href={`/zadachi-z-zhyttia/${prevId}`}
              className="flex-1 text-center bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 rounded-xl transition-colors text-sm"
            >
              ← Попередня
            </Link>
          )}
          <Link
            href="/zadachi-z-zhyttia"
            className="flex-1 text-center bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 rounded-xl transition-colors text-sm"
          >
            📋 Список
          </Link>
          {nextId && (
            <Link
              href={`/zadachi-z-zhyttia/${nextId}`}
              className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors text-sm"
            >
              Наступна →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
