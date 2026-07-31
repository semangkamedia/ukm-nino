// src/components/MemberForm.js
"use client";

import { useRouter } from "next/navigation";

export default function MemberForm({
  formData,
  setFormData,
  onSubmit,
  saving,
  title = "Form Member",
}) {
  const router = useRouter();

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
      <h2 className="text-lg font-bold text-slate-800 mb-4">{title}</h2>
      <form onSubmit={onSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">UKM</label>
            <input
              type="number"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.ukm}
              onChange={(e) => setFormData({ ...formData, ukm: Number(e.target.value) })}
              required
            />
          </div>
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">UMKM</label>
            <input
              type="number"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.umkm}
              onChange={(e) => setFormData({ ...formData, umkm: Number(e.target.value) })}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-400 mb-1 font-semibold">
            Nama Lengkap
          </label>
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Jenis Kelamin</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.jk}
              onChange={(e) => setFormData({ ...formData, jk: e.target.value })}
            >
              <option value="">-- Pilih / Kosong --</option>
              <option value="LK">LK</option>
              <option value="PR">PR</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Status</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="">-- Pilih / Kosong --</option>
              <option value="AL1">AL1</option>
              <option value="AL2">AL2</option>
              <option value="AL3">AL3</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Jenis Terbina</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.jenisTerbina}
              onChange={(e) => setFormData({ ...formData, jenisTerbina: e.target.value })}
            >
              <option value="">-- Pilih / Kosong --</option>
              <option value="HLQ">HLQ</option>
              <option value="SLM">SLM</option>
              <option value="KLS">KLS</option>
              <option value="NON-BINA">NON-BINA</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Pemberdayaan</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.pemberdayaan}
              onChange={(e) => setFormData({ ...formData, pemberdayaan: e.target.value })}
            >
              <option value="">-- Pilih / Kosong --</option>
              <option value="AKK">AKK</option>
              <option value="AKD">AKD</option>
              <option value="AKE">AKE</option>
              <option value="TRAINER">TRAINER</option>
              <option value="MENTOR">MENTOR</option>
              <option value="PETUGAS">PETUGAS</option>
              <option value="NON-TUGAS">NON-TUGAS</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Proses AL3</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.prosesAl3}
              onChange={(e) => setFormData({ ...formData, prosesAl3: e.target.value })}
            >
              <option value="">-- Pilih / Kosong --</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="LULUS">LULUS</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Keterangan</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
              value={formData.keterangan}
              onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
            >
              <option value="">-- Pilih / Kosong --</option>
              <option value="NON-BAYAR">NON-BAYAR</option>
              <option value="BAYAR">BAYAR</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-slate-400 mb-1 font-semibold">Jumlah Majlis</label>
          <input
            type="number"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
            value={formData.jumlahMajlis}
            onChange={(e) => setFormData({ ...formData, jumlahMajlis: Number(e.target.value) })}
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
