import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { districts, schools, formatPrice } from "@/data/schools";
import { DistrictCard } from "@/components/district-card";
import { HeroFeaturesCard } from "@/components/hero-features-card";

export default function HomePage() {
  const featured = schools.slice(0, 6);

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              <Sparkles className="h-4 w-4" />
              Toshkent oilalari uchun maktab qidiruvi
            </div>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Toshkentdagi eng yaxshi maktabni oson toping
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Tuman, til va to&apos;lov bo&apos;yicha maktablarni qidiring. Barcha ma&apos;lumotlar sodda va tushunarli tarzda berilgan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/schools"
                className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Maktablarni ko&apos;rish
              </Link>
              <Link
                href="/compare"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
              >
                Maktablarni taqqoslash
              </Link>
            </div>
          </div>
          <HeroFeaturesCard />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">Tumanlar</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Tuman bo&apos;yicha qidirish</h2>
          </div>
          <Link
            href="/districts"
            className="hidden items-center gap-2 text-sm font-semibold text-blue-600 md:inline-flex"
          >
            Barcha tumanlar
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {districts.map((district) => (
            <DistrictCard key={district.slug} district={district} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">Tavsiya etilgan</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Eng yuqori reytingli maktablar</h2>
          </div>
          <Link
            href="/schools"
            className="hidden items-center gap-2 text-sm font-semibold text-blue-600 md:inline-flex"
          >
            Barchasi
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((school) => (
            <article key={school.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{school.district}</p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">{school.name}</h3>
                </div>
                <div className="rounded-full bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">
                  ★ {school.rating.toFixed(1)}
                </div>
              </div>
              <div className="mt-4 rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Yillik to&apos;lov</p>
                <p className="mt-0.5 text-lg font-semibold text-blue-600">{formatPrice(school.yearlyPrice)}</p>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-slate-500">{school.curriculum}</span>
                <Link href={`/schools/${school.slug}`} className="font-semibold text-blue-600">
                  Batafsil →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
