export type School = {
  id: number;
  name: string;
  slug: string;
  district: string;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  website: string;
  telegram: string;
  /** API dan keladigan rasm URL (ixtiyoriy) */
  image_url?: string;
  languages: string[];
  curriculum: string;
  monthlyPrice: number;
  yearlyPrice: number;
  rating: number;
  gallery: string[];
  facilities: string[];
  description: string;
  verified: boolean;
  schoolType: string;
  admission: string;
};

export type DistrictSummary = {
  name: string;
  slug: string;
  schoolCount: number;
  startingYearlyPrice: number;
};
