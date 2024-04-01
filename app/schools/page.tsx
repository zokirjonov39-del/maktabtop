"use client";

import { useMemo, useState } from "react";
import { schools } from "@/data/schools";
import { SchoolCard } from "@/components/school-card";
import { FilterBar } from "@/components/filter-bar";
import { SearchBar } from "@/components/search-bar";
import { DistrictFilter } from "@/components/district-filter";
import { PRIVATE_SCHOOL_TYPE } from "@/lib/private-schools";

export default function SchoolsPage() {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("");
  const [filters, setFilters] = useState({
    monthly: "",
    language: "",
    schoolType: PRIVATE_SCHOOL_TYPE,
  });

  const visibleSchools = useMemo(() => {
    return schools.filter((school) => {
      const isPrivate = school.schoolType === PRIVATE_SCHOOL_TYPE;
      const districtMatch = district ? school.district === district : true;
      const queryMatch =
        school.name.toLowerCase().includes(query.toLowerCase()) ||
        school.district.toLowerCase().includes(query.toLowerCase());
      const monthlyMatch = filters.monthly ? school.monthlyPrice >= Number(filters.monthly) : true;
      const languageMatch = filters.language ? school.languages.includes(filters.language) : true;

      return isPrivate && districtMatch && queryMatch && monthlyMatch && languageMatch;
    });
  }, [district, filters, query]);

  return (
    <div className="mx-auto max-w-7xl bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Xususiy maktablar</h1>
        <p className="mt-2 text-base text-slate-600">
          Toshkentdagi faqat xususiy maktablar. Tuman, til va to&apos;lov bo&apos;yicha qidiring.
        </p>
      </div>

      <div className="mb-5">
        <DistrictFilter selected={district} onChange={setDistrict} />
      </div>

      <div className="mb-5">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      <div className="mb-8">
        <FilterBar district={district || undefined} filters={filters} onChange={setFilters} />
      </div>

      <p className="mb-6 text-sm text-slate-500">
        {visibleSchools.length} ta xususiy maktab topildi
        {district ? ` · ${district} tumani` : ""}
      </p>

      {visibleSchools.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {visibleSchools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center shadow-md">
          <p className="text-lg font-semibold text-slate-900">Maktab topilmadi</p>
          <p className="mt-2 text-sm text-slate-500">
            Boshqa tuman tanlang yoki filtrlarni o&apos;zgartiring.
          </p>
        </div>
      )}
    </div>
  );
}
