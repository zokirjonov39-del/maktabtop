/** Faqat xususiy maktablar — kollej va boshqa muassasalar kiritilmaydi */
export const PRIVATE_SCHOOL_TYPE = "Private" as const;

const EXCLUDED_NAME_PATTERN = /college|kollej|universitet|litsey|akademiya\s*kollej/i;

type SchoolSeedLike = {
  name: string;
  schoolType: string;
};

/** Maktab faqat xususiy turda va taqiqlangan nomlarda emasligini tekshiradi */
export function isPrivateSchoolOnly(school: SchoolSeedLike): boolean {
  return school.schoolType === PRIVATE_SCHOOL_TYPE && !EXCLUDED_NAME_PATTERN.test(school.name);
}
