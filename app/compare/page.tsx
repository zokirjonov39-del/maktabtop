"use client";

import { Fragment, useMemo, useState } from "react";
import { schools, formatPrice } from "@/data/schools";

export default function ComparePage() {
  const [selected, setSelected] = useState<string[]>([schools[0].slug, schools[1].slug, schools[2].slug]);

  const selectedSchools = useMemo(
    () => schools.filter((school) => selected.includes(school.slug)),
    [selected]
  );

  const toggleSchool = (slug: string) => {
    setSelected((current) => {
      if (current.includes(slug)) {
        return current.filter((value) => value !== slug);
      }
      if (current.length >= 3) {
        return [current[1], current[2], slug];
      }
      return [...current, slug];
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-600">Taqqoslash</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">3 tagacha maktabni taqqoslang</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Maktablarni yonma-yon solishtirib, to&apos;lov, dastur va reytingni ko&apos;ring.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          {schools.slice(0, 9).map((school) => (
            <button
              key={school.slug}
              type="button"
              onClick={() => toggleSchool(school.slug)}
              className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                selected.includes(school.slug)
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              {school.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid md:grid-cols-4">
          <div className="border-b border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700">
            Maktab
          </div>
          <div className="border-b border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 md:border-l">
            Oylik
          </div>
          <div className="border-b border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 md:border-l">
            Yillik
          </div>
          <div className="border-b border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 md:border-l">
            Dastur
          </div>
          {selectedSchools.length > 0 ? (
            selectedSchools.map((school) => (
              <Fragment key={school.slug}>
                <div className="border-b border-slate-200 p-4 text-sm font-semibold text-slate-900">
                  {school.name}
                </div>
                <div className="border-b border-slate-200 p-4 text-sm text-slate-700 md:border-l">
                  {formatPrice(school.monthlyPrice)}
                </div>
                <div className="border-b border-slate-200 p-4 text-sm text-slate-700 md:border-l">
                  {formatPrice(school.yearlyPrice)}
                </div>
                <div className="border-b border-slate-200 p-4 text-sm text-slate-700 md:border-l">
                  {school.curriculum}
                </div>
              </Fragment>
            ))
          ) : (
            <div className="col-span-4 p-6 text-sm text-slate-500">Taqqoslash uchun maktab tanlang.</div>
          )}
        </div>
      </div>
    </div>
  );
}
