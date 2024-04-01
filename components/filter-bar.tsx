"use client";

import { useMemo } from "react";
import { SlidersHorizontal } from "lucide-react";
import { schools } from "@/data/schools";
import { LANGUAGE_LABELS, MONTHLY_OPTIONS, SCHOOL_TYPE_OPTIONS } from "@/lib/constants";
import { PRIVATE_SCHOOL_TYPE } from "@/lib/private-schools";

export type SchoolFilters = {
  monthly: string;
  language: string;
  schoolType: string;
};

type FilterBarProps = {
  district?: string;
  filters: SchoolFilters;
  onChange: (filters: SchoolFilters) => void;
};

export function FilterBar({ district, filters, onChange }: FilterBarProps) {
  const languageOptions = useMemo(() => {
    const values = new Set(
      schools
        .filter((school) => (district ? school.district === district : true))
        .flatMap((school) => school.languages)
    );
    return [
      { value: "", label: "Har qanday" },
      ...Array.from(values)
        .sort()
        .map((lang) => ({ value: lang, label: LANGUAGE_LABELS[lang] ?? lang })),
    ];
  }, [district]);

  const update = (key: keyof SchoolFilters, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
        <SlidersHorizontal className="h-4 w-4 text-blue-600" />
        Filtrlar
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <label className="text-sm font-medium text-slate-600">
          <span className="mb-2 block">Oylik to&apos;lov</span>
          <select
            value={filters.monthly}
            onChange={(event) => update("monthly", event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            {MONTHLY_OPTIONS.map((option) => (
              <option key={option.value || "any"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-slate-600">
          <span className="mb-2 block">Ta&apos;lim tili</span>
          <select
            value={filters.language}
            onChange={(event) => update("language", event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            {languageOptions.map((option) => (
              <option key={option.value || "any"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-slate-600">
          <span className="mb-2 block">Maktab turi</span>
          <select
            value={PRIVATE_SCHOOL_TYPE}
            disabled
            aria-label="Faqat xususiy maktablar"
            className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3 py-2.5 text-sm text-slate-700 outline-none"
          >
            {SCHOOL_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
