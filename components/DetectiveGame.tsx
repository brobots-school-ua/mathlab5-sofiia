"use client";

import { useState } from "react";
import Link from "next/link";

type Clue = {
  id: number;
  order: number;
  task: string;
  hint: string | null;
  clueText: string;
  unlocked: boolean;
};

type Props = {
  caseId: number;
  description: string;
  clues: Clue[];
  finalQuestion: string;
  suspects: string[];
  alreadySolved: boolean;
  correctAnswer: string | null;
  prevId: number | null;
  nextId: number | null;
};

type ClueState = "locked" | "answering" | "unlocked";

export default function DetectiveGame({
  caseId, description, clues, finalQuestion, suspects,
  alreadySolved, correctAnswer, prevId, nextId,
}: Props) {
  // Initialize state from server data
  const [clueStates, setClueStates] = useState<Record<number, ClueState>>(() => {
    const init: Record<number, ClueState> = {};
    for (const c of clues) {
      init[c.id] = c.unlocked ? "unlocked" : "locked";
    }
    return init;
  });
  const [clueTexts, setClueTexts] = useState<Record<number, string>>(() => {
    const init: Record<number, string> = {};
    for (const c of clues) {
      if (c.unlocked) init[c.id] = c.clueText;
    }
    return init;
  });
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [wrongClues, setWrongClues] = useState<Record<number, boolean>>({});
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState<number | null>(null);

  const [solved, setSolved] = useState(alreadySolved);
  const [finalAnswer, setFinalAnswer] = useState<string | null>(correctAnswer);
  const [wrongSuspect, setWrongSuspect] = useState<string | null>(null);
  const [solvingLoading, setSolvingLoading] = useState(false);

  const allUnlocked = clues.every((c) => clueStates[c.id] === "unlocked");
  const unlockedCount = clues.filter((c) => clueStates[c.id] === "unlocked").length;

  async function handleUnlock(clueId: number) {
    const answer = answers[clueId] ?? "";
    if (!answer.trim() || loading !== null) return;

    setLoading(clueId);
    const res = await fetch("/api/detective/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clueId, answer }),
    });
    const data = await res.json();
    setLoading(null);

    if (data.correct) {
      setClueStates((prev) => ({ ...prev, [clueId]: "unlocked" }));
      setClueTexts((prev) => ({ ...prev, [clueId]: data.clueText }));
      setWrongClues((prev) => ({ ...prev, [clueId]: false }));
    } else {
      setWrongClues((prev) => ({ ...prev, [clueId]: true }));
    }
  }

  async function handleSuspectClick(suspect: string) {
    if (solved || solvingLoading) return;

    setSolvingLoading(true);
    const res = await fetch("/api/detective/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caseId, suspect }),
    });
    const data = await res.json();
    setSolvingLoading(false);

    if (data.correct) {
      setSolved(true);
      setFinalAnswer(suspect);
    } else {
      setWrongSuspect(suspect);
      setTimeout(() => setWrongSuspect(null), 1500);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Case description */}
      <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-indigo-400">
        <p className="text-xs font-semibold text-indigo-500 uppercase mb-1">Справа</p>
        <p className="text-slate-800 text-sm leading-relaxed">{description}</p>
      </div>

      {/* Clues */}
      <div className="flex flex-col gap-3">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide px-1">
          Підказки ({unlockedCount}/{clues.length})
        </p>

        {clues.map((clue, idx) => {
          const state = clueStates[clue.id];
          const isOpen = state === "answering";
          const isUnlocked = state === "unlocked";

          return (
            <div
              key={clue.id}
              className={`
                rounded-2xl border-2 overflow-hidden transition-all
                ${isUnlocked ? "border-green-300 bg-green-50" : isOpen ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white"}
              `}
            >
              {/* Clue header */}
              <button
                className="w-full text-left px-4 py-3 flex items-center gap-3"
                onClick={() => {
                  if (isUnlocked) return;
                  setClueStates((prev) => ({
                    ...prev,
                    [clue.id]: prev[clue.id] === "answering" ? "locked" : "answering",
                  }));
                }}
                disabled={isUnlocked}
              >
                <span className={`
                  shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold
                  ${isUnlocked ? "bg-green-400 text-white" : "bg-slate-100 text-slate-500"}
                `}>
                  {isUnlocked ? "✓" : idx + 1}
                </span>
                <span className={`flex-1 text-sm font-medium ${isUnlocked ? "text-green-800" : "text-slate-700"}`}>
                  {isUnlocked ? clueTexts[clue.id] : `Задача ${idx + 1}: розв'яжи, щоб відкрити підказку`}
                </span>
                {!isUnlocked && (
                  <span className="text-slate-400 text-lg">{isOpen ? "▲" : "▼"}</span>
                )}
              </button>

              {/* Task panel */}
              {isOpen && (
                <div className="px-4 pb-4 border-t border-indigo-100 pt-3">
                  <p className="text-sm text-slate-700 mb-3 leading-relaxed">{clue.task}</p>

                  {/* Hint toggle */}
                  {clue.hint && (
                    <button
                      className="text-xs text-indigo-400 hover:text-indigo-600 mb-2 underline"
                      onClick={() => setShowHints((prev) => ({ ...prev, [clue.id]: !prev[clue.id] }))}
                    >
                      {showHints[clue.id] ? "Сховати підказку" : "Показати підказку"}
                    </button>
                  )}
                  {showHints[clue.id] && clue.hint && (
                    <p className="text-xs text-indigo-600 bg-indigo-50 rounded-xl px-3 py-2 mb-2">{clue.hint}</p>
                  )}

                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="flex-1 border-2 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-indigo-400"
                      placeholder="Твоя відповідь"
                      value={answers[clue.id] ?? ""}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [clue.id]: e.target.value }))}
                      onKeyDown={(e) => e.key === "Enter" && handleUnlock(clue.id)}
                    />
                    <button
                      onClick={() => handleUnlock(clue.id)}
                      disabled={loading === clue.id}
                      className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-sm font-bold transition-colors disabled:opacity-60"
                    >
                      {loading === clue.id ? "⏳" : "Відкрити"}
                    </button>
                  </div>

                  {wrongClues[clue.id] && (
                    <p className="text-xs text-red-500 mt-2">Неправильно. Спробуй ще раз!</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Final question — show when all unlocked */}
      {allUnlocked && !solved && (
        <div className="bg-white rounded-2xl border-2 border-yellow-300 p-4">
          <p className="text-xs font-semibold text-yellow-600 uppercase mb-2">🔍 Фінальне запитання</p>
          <p className="text-slate-800 font-medium text-sm mb-4">{finalQuestion}</p>
          <div className="grid grid-cols-2 gap-2">
            {suspects.map((s) => (
              <button
                key={s}
                onClick={() => handleSuspectClick(s)}
                disabled={solvingLoading}
                className={`
                  border-2 rounded-xl py-3 px-4 text-sm font-semibold transition-all
                  ${wrongSuspect === s
                    ? "border-red-400 bg-red-50 text-red-600"
                    : "border-slate-200 bg-white hover:border-yellow-400 hover:bg-yellow-50 text-slate-700"}
                `}
              >
                {s}
              </button>
            ))}
          </div>
          {wrongSuspect && (
            <p className="text-center text-sm text-red-500 mt-2">Ні, це не {wrongSuspect}. Подумай ще!</p>
          )}
        </div>
      )}

      {/* Solved banner */}
      {solved && finalAnswer && (
        <div className="bg-green-50 border-2 border-green-300 rounded-2xl p-4">
          <p className="font-bold text-green-700 text-lg mb-1">🎉 Справу розкрито!</p>
          <p className="text-slate-700 text-sm">
            Правильна відповідь: <span className="font-bold text-green-800">{finalAnswer}</span>
          </p>
        </div>
      )}

      {/* Not all unlocked hint */}
      {!allUnlocked && !solved && (
        <p className="text-center text-xs text-slate-400">
          Відкрий всі {clues.length} підказки, щоб вгадати відповідь
        </p>
      )}

      {/* Navigation */}
      {solved && (
        <div className="flex gap-3 mt-2">
          {prevId && (
            <Link
              href={`/detective/${prevId}`}
              className="flex-1 text-center bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 rounded-xl transition-colors text-sm"
            >
              ← Попередня
            </Link>
          )}
          <Link
            href="/detective"
            className="flex-1 text-center bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 rounded-xl transition-colors text-sm"
          >
            📋 Список
          </Link>
          {nextId && (
            <Link
              href={`/detective/${nextId}`}
              className="flex-1 text-center bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 rounded-xl transition-colors text-sm"
            >
              Наступна →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
