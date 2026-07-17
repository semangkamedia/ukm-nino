// src/app/dashboard/users/page.js
"use client";
import useSWR, { mutate } from "swr";
import { Check, Shield } from "lucide-react";
import Image from "next/image";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function AdminUsersPage() {
  const { data: users, error, isLoading } = useSWR("/api/admin/users", fetcher);

  const toggleApprove = async (id, currentStatus) => {
    await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isApproved: !currentStatus }),
    });
    mutate("/api/admin/users");
  };

  if (isLoading)
    return (
      <div className="text-center py-10 text-xs text-slate-400">
        Memuat data user...
      </div>
    );
  if (error)
    return (
      <div className="text-center py-10 text-xs text-red-500">
        Gagal memuat data.
      </div>
    );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          Manajemen Akses User
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Khusus Role Admin untuk memberikan persetujuan aplikasi
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="divide-y divide-slate-100">
          {users.map((user) => (
            <div
              key={user._id}
              className="p-4 flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-brand-100 flex items-center justify-center text-brand-600 font-bold">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name}
                      fill
                      sizes="40px"
                      className="object-cover"
                      referrerPolicy="no-referrer" // Mencegah blokir HTTP referrer dari Google
                    />
                  ) : (
                    // Fallback berupa inisial huruf jika URL gambar kosong
                    <span>{user.name?.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-700 flex items-center gap-1.5">
                    {user.name}
                    {user.role === "admin" && (
                      <Shield size={14} className="text-brand-500" />
                    )}
                  </h3>
                  <span className="text-xs text-slate-400">{user.email}</span>
                </div>
              </div>
              <button
                onClick={() => toggleApprove(user._id, user.isApproved)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition ${
                  user.isApproved
                    ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                    : "bg-brand-50 text-brand-600 hover:bg-brand-100"
                }`}
              >
                <Check size={14} className={user.isApproved ? "" : "hidden"} />
                {user.isApproved ? "Approved" : "Not Approved"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
