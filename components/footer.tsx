import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold text-slate-900">MAKTABTOP</p>
            <p className="text-sm text-slate-500">Toshkent oilalari uchun maktab qidiruvi</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <Link href="/schools" className="transition hover:text-slate-900">
            Maktablar
          </Link>
          <Link href="/districts" className="transition hover:text-slate-900">
            Tumanlar
          </Link>
          <Link href="/compare" className="transition hover:text-slate-900">
            Taqqoslash
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-700"
          >
            Aloqa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
