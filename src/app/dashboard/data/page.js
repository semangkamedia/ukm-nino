// src/app/dashboard/data/page.js
"use client";
import useSWR from "swr";
import Link from "next/link";
import { Edit2, Plus, Trash2 } from "lucide-react";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function DataUmkmPage() {
  const {
    data: members,
    error,
    isLoading,
    mutate,
  } = useSWR("/api/members/grouped", fetcher);

  const handleDelete = async (id, nama) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus data ${nama}?`)) return;

    try {
      const res = await fetch(`/api/members/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        mutate();
      } else {
        const err = await res.json();
        alert(`Gagal menghapus data: ${err.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat menghapus data.");
    }
  };

  if (isLoading)
    return (
      <div className="text-center py-10 text-xs text-slate-400">
        Memuat data member...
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Data Terbina UMKM</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Daftar member aktif yang dikelompokkan per UMKM
          </p>
        </div>
        <Link
          href="/dashboard/data/create"
          className="inline-flex items-center justify-center gap-2 bg-brand-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-600 transition shadow-md shadow-brand-100"
        >
          <Plus size={16} />
          Tambah Data
        </Link>
      </div>

      {Object.keys(members).length === 0 && (
        <div className="text-center py-10 text-slate-500 bg-white rounded-3xl border border-slate-100 shadow-sm">
          Belum ada data member.
        </div>
      )}

      {Object.keys(members).map((umkmId) => (
        <div
          key={umkmId}
          className="bg-white rounded-3xl border border-slate-100 p-4 shadow-sm space-y-3"
        >
          <div className="px-2 py-1 bg-brand-50 text-brand-600 text-xs font-bold rounded-lg w-fit">
            UMKM Kelompok {umkmId}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-xs">
                  <th className="py-2 px-2">Nama</th>
                  <th className="py-2 px-2">JK</th>
                  <th className="py-2 px-2">Status</th>
                  <th className="py-2 px-2">Keterangan</th>
                  <th className="py-2 px-2 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-slate-700">
                {members[umkmId].map((member) => (
                  <tr key={member._id} className="hover:bg-slate-50/50">
                    <td className="py-3 px-2 font-medium">{member.nama}</td>
                    <td className="py-3 px-2 text-xs">{member.jk}</td>
                    <td className="py-3 px-2">
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-xs font-medium">
                        {member.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-xs">{member.keterangan}</td>
                    <td className="py-3 px-2 text-center">
                      <div className="inline-flex items-center gap-1 justify-center">
                        <Link
                          href={`/dashboard/data/${member._id}`}
                          className="p-2 bg-slate-50 text-slate-500 hover:text-brand-500 hover:bg-brand-50 rounded-xl transition"
                          title="Edit"
                        >
                          <Edit2 size={14} />
                        </Link>
                        <button
                          onClick={() => handleDelete(member._id, member.nama)}
                          className="p-2 bg-slate-50 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition"
                          title="Hapus"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
