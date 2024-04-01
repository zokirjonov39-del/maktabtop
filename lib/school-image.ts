export const DEFAULT_SCHOOL_IMAGE = "/default-school.jpg";

type SchoolImageSource = {
  gallery?: string[] | null;
  image_url?: string | null;
} | null | undefined;

/** Maktab rasmi URL — gallery yoki API image_url, bo'lmasa placeholder */
export function getSchoolImageUrl(school: SchoolImageSource): string {
  const fromGallery = school?.gallery?.[0]?.trim();
  const fromApi = school?.image_url?.trim();

  if (fromGallery) return fromGallery;
  if (fromApi) return fromApi;

  return DEFAULT_SCHOOL_IMAGE;
}

export function isRemoteImage(src: string): boolean {
  return src.startsWith("http://") || src.startsWith("https://");
}
