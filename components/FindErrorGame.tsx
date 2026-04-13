"use client";

import { useState } from "react";
import Link from "next/link";

type Step = { id: number; order: number; text: string };

type Props = {
  taskId: number;
  problem: string;
  steps: Step[];
  explanation: string;
  alreadySolved: boolean;
  prevId: number | null;
  nextId: number | null;
};

type StepState = "idle" | "correct" | "wrong";

export default function FindErrorGame({
  taskId, problem, steps, explanation, alreadySolved, prevId, nextId,
}: Props) {
  const [stepStates, setStepStates] = useState<Record<number, StepState>>({});
  const [solved, setSolved] = useState(alreadySolved);
  const [errorStepId, setErrorStepId] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(alreadySolved);
  const [loading, setLoading] = useState<number | null>(null);
  const [noErrorWrong, setNoErrorWrong] = useState(false);

  const anyWrong = Object.values(stepStates).some((s) => s === "wrong") || noErrorWrong;

  async function handleStepClick(stepId: number) {
    if (solved || stepStates[stepId] === "wrong" || loading !== null) return;

    setLoading(stepId);
    const res = await fetch("/api/find-error", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ findErrorId: taskId, stepId }),
    });
    const data = await res.json();
    setLoading(null);

    if (data.correct) {
      setStepStates((prev) => ({ ...prev, [stepId]: "correct" }));
      setErrorStepId(stepId);
      setSolved(true);
      setShowExplanation(true);
    } else {
      setStepStates((prev) => ({ ...prev, [stepId]: "wrong" }));
      // Reveal correct after 3 wrong attempts
      const wrongCount = Object.values({ ...stepStates, [stepId]: "wrong" })
        .filter((s) => s === "wrong").length;
      if (wrongCount >= steps.length - 1) {
        // All but one tried — reveal
        setErrorStepId(data.errorStepId);
        setSolved(true);
        setShowExplanation(true);
      }
    }
  }

  function getStepStyle(step: Step): string {
    const state = stepStates[step.id];
    const isErrorStep = errorStepId === step.id;

    if (isErrorStep) return "bg-red-100 border-red-400 text-red-800 ring-2 ring-red-300";
    if (state === "wrong") return "bg-slate-100 border-slate-300 text-slate-400 line-through cursor-not-allowed";
    if (solved) return "bg-slate-50 border-slate-200 text-slate-500 cursor-default";
    if (loading === step.id) return "bg-blue-50 border-blue-300 animate-pulse cursor-wait";
    return "bg-white border-slate-200 hover:border-orange-400 hover:bg-orange-50 hover:shadow-md cursor-pointer active:scale-98";
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Problem statement */}
      <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-blue-400">
        <p className="text-xs font-semibold text-blue-500 uppercase mb-1">Задача</p>
        <p className="text-slate-800 font-medium">{problem}</p>
      </div>

      {/* Instruction */}
      {!solved && (
        <p className="text-center text-sm text-slate-500">
          👇 Натисни на той крок, де допущена помилка
        </p>
      )}

      {/* Steps */}
      <div className="flex flex-col gap-2">
        {steps.map((step, idx) => (
          <button
            key={step.id}
            onClick={() => handleStepClick(step.id)}
            disabled={solved && errorStepId !== step.id}
            className={`
              w-full text-left border-2 rounded-2xl px-4 py-3 transition-all
              ${getStepStyle(step)}
            `}
          >
            <div className="flex items-start gap-3">
              <span className={`
                text-xs font-bold shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center
                ${errorStepId === step.id ? "bg-red-400 text-white" : "bg-slate-100 text-slate-500"}
              `}>
                {idx + 1}
              </span>
              <span className="whitespace-pre-line text-sm leading-relaxed font-mono">
                {step.text}
              </span>
              {errorStepId === step.id && (
                <span className="ml-auto text-xl shrink-0">❌</span>
              )}
              {stepStates[step.id] === "wrong" && errorStepId !== step.id && (
                <span className="ml-auto text-lg shrink-0 opacity-50">✗</span>
              )}
            </div>
          </button>
        ))}

        {/* "No error" option — always wrong */}
        {!solved && (
          <button
            onClick={() => { setNoErrorWrong(true); }}
            className={`
              w-full text-left border-2 rounded-2xl px-4 py-3 transition-all
              ${noErrorWrong
                ? "bg-slate-100 border-slate-300 text-slate-400 line-through cursor-not-allowed"
                : "bg-white border-slate-200 hover:border-orange-400 hover:bg-orange-50 hover:shadow-md cursor-pointer"}
            `}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold shrink-0 w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center">
                ?
              </span>
              <span className="text-sm text-slate-500 italic">Помилки немає</span>
              {noErrorWrong && <span className="ml-auto text-lg opacity-50">✗</span>}
            </div>
          </button>
        )}
      </div>

      {/* Hint after first wrong click */}
      {anyWrong && !solved && (
        <p className="text-center text-sm text-orange-500 bg-orange-50 rounded-xl px-3 py-2">
          {noErrorWrong && !Object.values(stepStates).some(s => s === "wrong")
            ? "У кожній задачі є помилка. Шукай уважніше! 🔍"
            : "Не вірно. Спробуй інший крок!"}
        </p>
      )}

      {/* Result */}
      {solved && (
        <div className={`rounded-2xl p-4 ${showExplanation ? "bg-green-50 border border-green-200" : ""}`}>
          {errorStepId && (
            <p className="font-bold text-green-700 text-lg mb-2">
              {Object.values(stepStates).some((s) => s === "correct")
                ? "🎉 Правильно! Ти знайшов помилку!"
                : "💡 Ось де була помилка:"}
            </p>
          )}
          {showExplanation && (
            <p className="text-slate-700 text-sm leading-relaxed">{explanation}</p>
          )}
        </div>
      )}

      {/* Navigation */}
      {solved && (
        <div className="flex gap-3 mt-2">
          {prevId && (
            <Link
              href={`/znajdi-pomylku/${prevId}`}
              className="flex-1 text-center bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 rounded-xl transition-colors text-sm"
            >
              ← Попередня
            </Link>
          )}
          <Link
            href="/znajdi-pomylku"
            className="flex-1 text-center bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 rounded-xl transition-colors text-sm"
          >
            📋 Список
          </Link>
          {nextId && (
            <Link
              href={`/znajdi-pomylku/${nextId}`}
              className="flex-1 text-center bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors text-sm"
            >
              Наступна →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
