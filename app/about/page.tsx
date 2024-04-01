import { ShieldCheck, Compass, GraduationCap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold text-blue-600">Biz haqimizda</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Toshkent oilalari uchun maktab qidiruvi</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
          MAKTABTOP ota-onalarga Toshkentdagi maktablarni sodda va ishonchli tarzda tanlashda yordam beradi.
          Har bir maktab o&apos;z tumaniga ajratilgan, to&apos;lovlar esa aniq ko&apos;rsatilgan.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          {
            icon: Compass,
            title: "Tuman bo'yicha qidirish",
            description: "Qaysi tumanda qancha maktab borligini bir ko'rishda bilib oling.",
          },
          {
            icon: ShieldCheck,
            title: "Tasdiqlangan ro'yxatlar",
            description: "Ishonchli va yangi maktablar aniq belgilar bilan ko'rsatiladi.",
          },
          {
            icon: GraduationCap,
            title: "Oila uchun qulay dizayn",
            description: "Yosh boladan qariyalargacha foydalanish oson, sodda interfeys.",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
