import type { Amenity } from "@/lib/facilities";

type SchoolCardAmenitiesProps = {
  amenities: Amenity[];
};

export function SchoolCardAmenities({ amenities }: SchoolCardAmenitiesProps) {
  return (
    <div className="flex items-start justify-around gap-2 border-t border-slate-100 pt-5">
      {amenities.map(({ icon: Icon, label }) => (
        <div key={label} className="flex flex-1 flex-col items-center gap-1.5" title={label}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="text-center text-[11px] font-medium leading-tight text-slate-500">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
