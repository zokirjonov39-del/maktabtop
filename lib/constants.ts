export const DISTRICTS = [
  "Bektemir",
  "Chilonzor",
  "Mirobod",
  "Mirzo Ulug'bek",
  "Olmazor",
  "Sergeli",
  "Shayxontohur",
  "Uchtepa",
  "Yakkasaroy",
  "Yashnobod",
  "Yunusobod",
  "Yangihayot",
] as const;

export const SCHOOL_TYPE_LABELS: Record<string, string> = {
  Private: "Xususiy",
};

export const LANGUAGE_LABELS: Record<string, string> = {
  English: "Ingliz",
  Russian: "Rus",
  Uzbek: "O'zbek",
  Arabic: "Arab",
  German: "Nemis",
};

export const MONTHLY_OPTIONS = [
  { value: "", label: "Har qanday" },
  { value: "1500000", label: "1 500 000 so'm+" },
  { value: "2000000", label: "2 000 000 so'm+" },
  { value: "2500000", label: "2 500 000 so'm+" },
];

/** Platformada faqat xususiy maktablar ko'rsatiladi */
export const SCHOOL_TYPE_OPTIONS = [{ value: "Private", label: "Xususiy" }];
