"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Введи своє ім'я (мінімум 2 символи)");
      return;
    }
    setLoading(true);
    const result = await signIn("credentials", {
      name: name.trim(),
      redirect: false,
    });
    if (result?.ok) {
      router.push("/");
    } else {
      setError("Щось пішло не так. Спробуй ще раз.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-500 to-purple-600 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm text-center">
        {/* Logo */}
        <div className="text-6xl mb-4">📐</div>
        <h1 className="text-2xl font-extrabold text-indigo-700 mb-1">MathLab 5</h1>
        <p className="text-slate-500 text-sm mb-6">Математика 5 клас</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-left text-sm font-medium text-slate-700 mb-1">
              Як тебе звати?
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(""); }}
              placeholder="Наприклад: Тарас"
              className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-indigo-400 transition-colors"
              disabled={loading}
              autoFocus
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm bg-red-50 rounded-lg px-3 py-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl text-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Завантаження..." : "Вперед! 🚀"}
          </button>
        </form>

        <p className="text-xs text-slate-400 mt-4">
          Введи своє ім'я і починай навчатись!
        </p>
      </div>
    </div>
  );
}
