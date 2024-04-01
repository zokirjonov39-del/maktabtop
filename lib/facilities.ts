import { Bus, Dumbbell, FlaskConical, UtensilsCrossed, type LucideIcon } from "lucide-react";

export type Amenity = {
  icon: LucideIcon;
  label: string;
};

const AMENITY_RULES: { keywords: string[]; icon: LucideIcon; label: string }[] = [
  { keywords: ["sport", "football", "gym", "stadium", "pitch"], icon: Dumbbell, label: "Sport zali" },
  { keywords: ["lab", "stem", "science"], icon: FlaskConical, label: "Laboratoriya" },
  { keywords: ["kitchen", "cafeteria", "dining", "food", "oshxona"], icon: UtensilsCrossed, label: "Oshxona" },
  { keywords: ["transport", "bus", "shuttle"], icon: Bus, label: "Transport" },
];

export function getSchoolAmenities(facilities: string[]): Amenity[] {
  const found: Amenity[] = [];
  const lowerFacilities = facilities.map((f) => f.toLowerCase());

  for (const rule of AMENITY_RULES) {
    const hasMatch = lowerFacilities.some((facility) =>
      rule.keywords.some((keyword) => facility.includes(keyword))
    );
    if (hasMatch) {
      found.push({ icon: rule.icon, label: rule.label });
    }
  }

  if (found.length === 0) {
    return [
      { icon: Dumbbell, label: "Sport zali" },
      { icon: FlaskConical, label: "Laboratoriya" },
      { icon: UtensilsCrossed, label: "Oshxona" },
    ];
  }

  return found.slice(0, 4);
}
