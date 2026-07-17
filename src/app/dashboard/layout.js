// src/app/dashboard/layout.js
"use client";
import Link from "next/link";
import { LayoutDashboard, Database, Users, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-neutralBg flex flex-col pb-20 md:pb-0 md:pl-64">
      {/* Sidebar untuk Desktop */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-100 p-6 hidden md:flex flex-col justify-between">
        <div className="space-y-6">
          <div className="text-brand-900 font-bold text-lg flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-500 rounded-xl flex items-center justify-center text-white">
              <LayoutDashboard size={18} />
            </div>
            UKM Portal
          </div>
          <nav className="space-y-2 flex flex-col text-sm font-medium text-slate-600">
            <Link
              href="/dashboard"
              className="p-3 hover:bg-brand-50 hover:text-brand-600 rounded-xl flex items-center gap-3"
            >
              <LayoutDashboard size={18} /> Ringkasan
            </Link>
            <Link
              href="/dashboard/data"
              className="p-3 hover:bg-brand-50 hover:text-brand-600 rounded-xl flex items-center gap-3"
            >
              <Database size={18} /> Data UMKM
            </Link>
            <Link
              href="/dashboard/users"
              className="p-3 hover:bg-brand-50 hover:text-brand-600 rounded-xl flex items-center gap-3"
            >
              <Users size={18} /> Approval Admin
            </Link>
          </nav>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="p-3 text-slate-500 hover:text-red-500 rounded-xl flex items-center gap-3 text-sm font-medium"
        >
          <LogOut size={18} /> Keluar
        </button>
      </aside>

      {/* Konten Utama */}
      <main className="p-4 md:p-8 flex-1">{children}</main>

      {/* Bottom Navbar khusus Mobile-First View (Sesuai Mockup) */}
      <nav className="fixed bottom-0 inset-x-0 h-16 bg-white border-t border-slate-100 flex items-center justify-around md:hidden z-50 px-4">
        <Link
          href="/dashboard"
          className="flex flex-col items-center justify-center text-brand-500"
        >
          <LayoutDashboard size={20} />
          <span className="text-[10px] mt-0.5 font-medium">Home</span>
        </Link>
        <Link
          href="/dashboard/data"
          className="flex flex-col items-center justify-center text-slate-400 hover:text-brand-500"
        >
          <Database size={20} />
          <span className="text-[10px] mt-0.5 font-medium">Data</span>
        </Link>
        <Link
          href="/dashboard/users"
          className="flex flex-col items-center justify-center text-slate-400 hover:text-brand-500"
        >
          <Users size={20} />
          <span className="text-[10px] mt-0.5 font-medium">Users</span>
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex flex-col items-center justify-center text-slate-400"
        >
          <LogOut size={20} />
          <span className="text-[10px] mt-0.5 font-medium">Keluar</span>
        </button>
      </nav>
    </div>
  );
}
