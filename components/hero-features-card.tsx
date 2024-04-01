"use client";

import { BadgeCheck, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  "Toshkentning barcha 12 tumanidagi tasdiqlangan maktablar",
  "Oylik va yillik to'lovlar aniq ko'rsatilgan",
  "Til, to'lov va maktab turi bo'yicha qulay filtrlar",
];

export function HeroFeaturesCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Nega MAKTABTOP?</h2>
        <div className="rounded-full bg-blue-50 p-2 text-blue-600">
          <GraduationCap className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-6 space-y-3">
        {features.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
            <BadgeCheck className="h-5 w-5 shrink-0 text-blue-600" />
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
