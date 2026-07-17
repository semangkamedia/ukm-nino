// src/app/dashboard/data/[id]/page.js
"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import useSWR from "swr";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function EditMemberPage() {
  const router = useRouter();
  const { id } = useParams();
  const {
    data: member,
    error,
    isLoading,
  } = useSWR(`/api/members/${id}`, fetcher);
  const [formData, setFormData] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (member) setFormData(member);
  }, [member]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch(`/api/members/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (res.ok) {
      alert("Data berhasil diperbarui!");
      router.push("/dashboard/data");
    }
    setSaving(false);
  };

  if (isLoading || !formData)
    return (
      <div className="text-center py-10 text-xs text-slate-400">
        Memuat detail data...
      </div>
    );
  if (error)
    return (
      <div className="text-center py-10 text-xs text-red-500">
        Gagal memuat detail data.
      </div>
    );

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
      <h2 className="text-lg font-bold text-slate-800 mb-4">
        Edit Data Member
      </h2>
      <form onSubmit={handleUpdate} className="space-y-4 text-xs">
        <div>
          <label className="block text-slate-400 mb-1 font-semibold">
            Nama Lengkap
          </label>
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">
              Status
            </label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
            >
              <option value="AL1">AL1</option>
              <option value="AL2">AL2</option>
              <option value="AL3">AL3</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">
              Keterangan
            </label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.keterangan}
              onChange={(e) =>
                setFormData({ ...formData, keterangan: e.target.value })
              }
            >
              <option value="NON-BAYAR">NON-BAYAR</option>
              <option value="BAYAR">BAYAR</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-slate-400 mb-1 font-semibold">
            Jumlah Majlis
          </label>
          <input
            type="number"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
            value={formData.jumlahMajlis}
            onChange={(e) =>
              setFormData({ ...formData, jumlahMajlis: Number(e.target.value) })
            }
          />
        </div>
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="w-1/2 py-3 bg-slate-100 text-slate-600 font-semibold rounded-2xl text-center"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={saving}
            className="w-1/2 py-3 bg-brand-500 text-white font-semibold rounded-2xl text-center shadow-md shadow-brand-100"
          >
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}
