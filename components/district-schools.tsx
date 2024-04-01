"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DistrictSummary, School } from "@/types/school";
import { FilterBar } from "@/components/filter-bar";
import { SchoolCard } from "@/components/school-card";
import { SearchBar } from "@/components/search-bar";

type DistrictSchoolsProps = {
  district: DistrictSummary;
  schools: School[];
};

export function DistrictSchools({ district, schools }: DistrictSchoolsProps) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    monthly: "",
    language: "",
    schoolType: "",
  });

  const visibleSchools = useMemo(() => {
    return schools.filter((school) => {
      const queryMatch =
        school.name.toLowerCase().includes(query.toLowerCase()) ||
        school.district.toLowerCase().includes(query.toLowerCase());
      const monthlyMatch = filters.monthly ? school.monthlyPrice >= Number(filters.monthly) : true;
      const languageMatch = filters.language ? school.languages.includes(filters.language) : true;
      const schoolTypeMatch = filters.schoolType ? school.schoolType === filters.schoolType : true;
      return queryMatch && monthlyMatch && languageMatch && schoolTypeMatch;
    });
  }, [filters, query, schools]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/districts" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
        <ArrowRight className="h-4 w-4 rotate-180" /> Tumanlarga qaytish
      </Link>

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">{district.name}</h1>
        <p className="mt-2 text-base text-slate-600">
          Faqat {district.name} tumani maktablari ko&apos;rsatilmoqda.
        </p>
      </div>

      <div className="mb-4">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      <div className="mb-6">
        <FilterBar district={district.name} filters={filters} onChange={setFilters} />
      </div>

      <p className="mb-4 text-sm text-slate-500">{visibleSchools.length} ta maktab topildi</p>

      {visibleSchools.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {visibleSchools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
          <p className="text-lg font-semibold text-slate-900">Maktab topilmadi</p>
          <p className="mt-2 text-sm text-slate-500">Filtrlarni o&apos;zgartirib qayta urinib ko&apos;ring.</p>
        </div>
      )}
    </div>
  );
}
