// src/app/dashboard/access-limited/page.js
"use client";
import { signOut } from "next-auth/react";
import { Clock } from "lucide-react";

export default function AccessLimited() {
  return (
    <div className="min-h-screen bg-brand-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-3xl flex items-center justify-center mb-6">
        <Clock size={32} />
      </div>
      <h1 className="text-2xl font-bold text-slate-800">
        Menunggu Persetujuan
      </h1>
      <p className="mt-2 text-sm text-slate-500 max-w-xs leading-relaxed">
        Akun Anda berhasil didaftarkan. Silakan hubungi Admin untuk memberikan
        persetujuan akses dashboard.
      </p>
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="mt-6 px-6 py-3 bg-white border border-slate-200 text-slate-600 font-medium rounded-2xl shadow-sm hover:bg-slate-50 text-sm transition"
      >
        Keluar Akun
      </button>
    </div>
  );
}
