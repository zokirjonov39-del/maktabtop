import { Mail, PhoneCall, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold text-blue-600">Aloqa</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Maktab tanlashda yordam kerakmi?</h1>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Mutaxassislarimiz tuman, to&apos;lov va maktab turini solishtirib, oilangiz uchun eng mos variantni topishga yordam beradi.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <PhoneCall className="h-5 w-5 text-blue-600" /> +998 71 200 16 16
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-blue-600" /> hello@maktabtop.uz
            </div>
            <div className="flex items-center gap-3">
              <Send className="h-5 w-5 text-blue-600" /> @maktabtop
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
          <div className="grid gap-4">
            <input placeholder="Ismingiz" className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500" />
            <input placeholder="Email manzilingiz" className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500" />
            <textarea
              rows={5}
              placeholder="Farzandingiz haqida va qanday maktab izlayotganingizni yozing"
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
            />
            <button type="button" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
              Maslahat so&apos;rash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
