import { districts } from "@/data/schools";
import { DistrictCard } from "@/components/district-card";

export default function DistrictsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-600">Tumanlar</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Tuman bo&apos;yicha maktablar</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Toshkentning barcha rasmiy tumanlari bo&apos;yicha maktablarni ko&apos;ring.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {districts.map((district) => (
          <DistrictCard key={district.slug} district={district} />
        ))}
      </div>
    </div>
  );
}
