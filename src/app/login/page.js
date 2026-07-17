// src/app/login/page.js
"use client";
import { signIn } from "next-auth/react";
import { LayoutDashboard } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-neutralBg flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm bg-white p-8 rounded-4xl shadow-sm border border-slate-100 text-center">
        <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-500 mx-auto mb-4">
          <LayoutDashboard size={24} />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Selamat Datang</h2>
        <p className="text-xs text-slate-500 mt-1 mb-6">
          Silakan masuk menggunakan akun Google Anda
        </p>

        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="w-full py-3.5 px-4 bg-white border border-slate-200 text-slate-700 font-medium rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-50 transition text-sm shadow-sm"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.52 1.58 14.96 1 12 1 7.35 1 3.39 3.65 1.39 7.5l3.77 2.93c.89-2.66 3.38-4.39 6.84-4.39z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.82-.07-1.61-.21-2.38H12v4.51h6.44c-.28 1.47-1.11 2.71-2.36 3.55l3.66 2.84c2.14-1.97 3.38-4.88 3.38-8.52z"
            />
            <path
              fill="#FBBC05"
              d="M5.16 14.93c-.23-.69-.36-1.43-.36-2.19s.13-1.5.36-2.19L1.39 7.62C.5 9.4.01 11.4.01 13.5s.49 4.1 1.38 5.88l3.77-2.95z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.66-2.84c-1.01.68-2.31 1.09-4.3 1.09-3.46 0-5.95-1.73-6.84-4.39L1.39 16.88C3.39 20.35 7.35 23 12 23z"
            />
          </svg>
          Lanjutkan dengan Google
        </button>
      </div>
    </div>
  );
}
