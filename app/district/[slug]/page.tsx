import { notFound } from "next/navigation";
import { getDistrictBySlug, getDistrictSchools } from "@/data/schools";
import { DistrictSchools } from "@/components/district-schools";

export default async function DistrictPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);
  const schools = getDistrictSchools(slug);

  if (!district) {
    notFound();
  }

  return <DistrictSchools district={district} schools={schools} />;
}
