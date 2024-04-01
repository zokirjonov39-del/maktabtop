import Link from "next/link";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import type { School } from "@/types/school";
import { formatPrice } from "@/data/schools";
import { getSchoolAmenities } from "@/lib/facilities";
import { getSchoolImageUrl } from "@/lib/school-image";
import { LANGUAGE_LABELS, SCHOOL_TYPE_LABELS } from "@/lib/constants";
import { SchoolCardImage } from "@/components/school-card-image";
import { SchoolCardAmenities } from "@/components/school-card-amenities";

type SchoolCardProps = {
  school: School;
};

export function SchoolCard({ school }: SchoolCardProps) {
  const amenities = getSchoolAmenities(school?.facilities ?? []);
  const imageUrl = getSchoolImageUrl(school);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <SchoolCardImage src={imageUrl} alt={school?.name ?? "Maktab rasmi"} />
        {school?.verified ? (
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-blue-700 shadow-sm">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Tasdiqlangan
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-lg font-bold leading-snug text-slate-900">
              {school?.name}
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{school?.district}</span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-700">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            {school?.rating?.toFixed(1) ?? "—"}
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {school?.languages?.slice(0, 2).map((language) => (
            <span
              key={language}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
            >
              {LANGUAGE_LABELS[language] ?? language}
            </span>
          ))}
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            {SCHOOL_TYPE_LABELS.Private}
          </span>
        </div>

        <div className="mb-5 rounded-xl bg-slate-50 px-4 py-3">
          <p className="text-xs font-medium text-slate-500">Oylik to&apos;lov</p>
          <p className="mt-0.5 text-lg font-bold text-slate-900">
            {school?.monthlyPrice != null ? formatPrice(school.monthlyPrice) : "—"}
          </p>
        </div>

        <div className="mt-auto space-y-5">
          <SchoolCardAmenities amenities={amenities} />

          <Link
            href={`/schools/${school?.slug ?? ""}`}
            className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Batafsil
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
