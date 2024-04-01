import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAKTABTOP | Toshkent maktablari qidiruvi",
  description:
    "Toshkentdagi maktablarni tuman, til va to'lov bo'yicha qidiring. Oila uchun sodda va tushunarli maktab tanlash platformasi.",
  keywords: ["Toshkent maktablari", "xususiy maktablar", "maktab qidiruvi", "MAKTABTOP"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uz">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
