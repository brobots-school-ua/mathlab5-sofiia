"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
    >
      Вийти
    </button>
  );
}
