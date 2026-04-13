import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MathLab 5 — Математика 5 клас",
  description: "Інтерактивна платформа з математики для 5 класу",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className="h-full">
      <body className={`${geist.className} min-h-full flex flex-col bg-slate-50`}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
