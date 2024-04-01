import Link from "next/link";
import { ArrowRight, MapPin, Building2 } from "lucide-react";
import type { DistrictSummary } from "@/types/school";
import { formatPrice } from "@/data/schools";

export function DistrictCard({ district }: { district: DistrictSummary }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
          <Building2 className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {district.schoolCount} ta maktab
        </span>
      </div>

      <h3 className="text-xl font-semibold text-slate-900">{district.name}</h3>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
        <MapPin className="h-3.5 w-3.5" />
        Toshkent tumani
      </p>
      <p className="mt-3 text-sm text-slate-600">
        Boshlang&apos;ich narx:{" "}
        <span className="font-semibold text-slate-900">
          {formatPrice(district.startingYearlyPrice)}/yil
        </span>
      </p>

      <Link
        href={`/district/${district.slug}`}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Maktablarni ko&apos;rish
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
