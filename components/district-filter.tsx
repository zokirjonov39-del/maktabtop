"use client";

import { MapPin } from "lucide-react";
import { DISTRICTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type DistrictFilterProps = {
  selected: string;
  onChange: (district: string) => void;
};

export function DistrictFilter({ selected, onChange }: DistrictFilterProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
        <MapPin className="h-4 w-4 text-blue-600" />
        Tumanlar
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChange("")}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition",
            selected === ""
              ? "bg-blue-600 text-white shadow-sm"
              : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:text-blue-700"
          )}
        >
          Barchasi
        </button>
        {DISTRICTS.map((district) => (
          <button
            key={district}
            type="button"
            onClick={() => onChange(district)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              selected === district
                ? "bg-blue-600 text-white shadow-sm"
                : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:text-blue-700"
            )}
          >
            {district}
          </button>
        ))}
      </div>
    </div>
  );
}
