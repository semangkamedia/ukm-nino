// src/app/page.js
import Link from "next/link";
import { ArrowRight, LayoutDashboard } from "lucide-react";

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-brand-50 flex flex-col items-center justify-center px-6 text-center">
      <div className="w-16 h-16 bg-brand-500 rounded-3xl flex items-center justify-center text-white mb-6 shadow-lg shadow-brand-200">
        <LayoutDashboard size={32} />
      </div>
      <h1 className="text-3xl font-extrabold text-brand-900 tracking-tight sm:text-4xl">
        Welcome UKM Portal
      </h1>
      <p className="mt-4 text-sm text-slate-600 max-w-xs sm:max-w-sm leading-relaxed">
        Sistem manajemen data terpadu dan rekapitulasi performa UMKM binaan
        secara real-time.
      </p>
      <div className="mt-8 w-full max-w-xs flex flex-col gap-3">
        <Link
          href="/login"
          className="w-full py-4 bg-brand-500 text-white font-semibold rounded-2xl shadow-md shadow-brand-200 hover:bg-brand-600 transition flex items-center justify-center gap-2 text-sm"
        >
          Masuk Ke Dashboard <ArrowRight size={16} />
        </Link>
        <Link
          href="/daftar"
          className="w-full py-4 bg-white text-brand-600 font-semibold rounded-2xl border border-brand-100 hover:bg-brand-50 transition text-sm"
        >
          Pendaftaran Member Baru
        </Link>
      </div>
    </div>
  );
}
