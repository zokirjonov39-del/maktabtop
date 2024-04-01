import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, Banknote, BadgeCent, MapPin, Phone, Globe, Send } from "lucide-react";
import { getSchoolBySlug, formatPrice } from "@/data/schools";

export default async function SchoolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);

  if (!school) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Link href="/schools" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
        <ArrowRight className="h-4 w-4 rotate-180" /> Back to schools
      </Link>
      <div className="overflow-hidden rounded-[32px] border border-slate-200/80 bg-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)]">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="relative h-[360px] overflow-hidden">
              <Image src={school.gallery[0]} alt={school.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
                  {school.verified ? <BadgeCheck className="h-4 w-4" /> : null}
                  {school.verified ? "Verified school" : "New listing"}
                </div>
                <h1 className="text-3xl font-semibold">{school.name}</h1>
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-200">
                  <MapPin className="h-4 w-4" /> {school.district} · {school.address}
                </p>
              </div>
            </div>
            <div className="grid gap-3 p-8 md:grid-cols-3">
              {school.gallery.slice(1).map((image) => (
                <div key={image} className="relative h-32 overflow-hidden rounded-2xl">
                  <Image src={image} alt={`${school.name} gallery`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 p-8">
            <div className="rounded-[24px] border border-slate-200/80 bg-slate-50 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Price</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900">Tuition Overview</h2>
                </div>
                <div className="rounded-full bg-blue-600 px-3 py-1 text-sm font-semibold text-white">★ {school.rating.toFixed(1)}</div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-4">
                  <p className="flex items-center gap-2 text-sm text-slate-500">
                    <BadgeCent className="h-4 w-4" /> Monthly
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900">{formatPrice(school.monthlyPrice)}</p>
                </div>
                <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
                  <p className="flex items-center gap-2 text-sm text-blue-700">
                    <Banknote className="h-4 w-4" /> Yearly
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-blue-700">{formatPrice(school.yearlyPrice)}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-slate-200/80 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">School Information</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{school.description}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Curriculum</p>
                  <p className="mt-1 font-medium text-slate-900">{school.curriculum}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">School Type</p>
                  <p className="mt-1 font-medium text-slate-900">{school.schoolType}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Admission</p>
                  <p className="mt-1 font-medium text-slate-900">{school.admission}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Facilities</p>
                  <p className="mt-1 font-medium text-slate-900">{school.facilities.join(", ")}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-slate-200/80 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">Languages & Contact</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {school.languages.map((language) => (
                  <span key={language} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700">{language}</span>
                ))}
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-blue-600" /> {school.phone}</p>
                <p className="flex items-center gap-2"><Globe className="h-4 w-4 text-blue-600" /> {school.website}</p>
                <p className="flex items-center gap-2"><Send className="h-4 w-4 text-blue-600" /> {school.telegram}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={`https://maps.google.com/?q=${school.latitude},${school.longitude}`} target="_blank" rel="noreferrer" className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white">
                View on Map
              </a>
              <a href={school.website} target="_blank" rel="noreferrer" className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
