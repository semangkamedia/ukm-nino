// src/app/daftar/page.js
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterMemberPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    ukm: "",
    umkm: "",
    nama: "",
    jk: "",
    status: "",
    jenisTerbina: "",
    pemberdayaan: "",
    prosesAl3: "",
    keterangan: "",
    jumlahMajlis: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("Pendaftaran berhasil!");
        router.push("/");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutralBg py-8 px-4 flex justify-center items-center">
      <div className="w-full max-w-md bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6">
          Form Pendaftaran Member
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                ID UKM (Angka)
              </label>
              <input
                type="number"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                value={formData.ukm}
                onChange={(e) =>
                  setFormData({ ...formData, ukm: Number(e.target.value) })
                }
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                ID UMKM (Angka)
              </label>
              <input
                type="number"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                value={formData.umkm}
                onChange={(e) =>
                  setFormData({ ...formData, umkm: Number(e.target.value) })
                }
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
              value={formData.nama}
              onChange={(e) =>
                setFormData({ ...formData, nama: e.target.value })
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Jenis Kelamin
              </label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                value={formData.jk}
                onChange={(e) =>
                  setFormData({ ...formData, jk: e.target.value })
                }
              >
                <option value="">-- Pilih / Kosong --</option>
                <option value="LK">Laki-Laki (LK)</option>
                <option value="PR">Perempuan (PR)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Status
              </label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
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
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Jenis Terbina
              </label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                value={formData.jenisTerbina}
                onChange={(e) =>
                  setFormData({ ...formData, jenisTerbina: e.target.value })
                }
              >
                <option value="">-- Pilih / Kosong --</option>
                <option value="HLQ">HLQ</option>
                <option value="SLM">SLM</option>
                <option value="KLS">KLS</option>
                <option value="NON-BINA">NON-BINA</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Pemberdayaan
              </label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                value={formData.pemberdayaan}
                onChange={(e) =>
                  setFormData({ ...formData, pemberdayaan: e.target.value })
                }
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
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Proses AL3
              </label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                value={formData.prosesAl3}
                onChange={(e) =>
                  setFormData({ ...formData, prosesAl3: e.target.value })
                }
              >
                <option value="">-- Pilih / Kosong --</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="LULUS">LULUS</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Keterangan
              </label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                value={formData.keterangan}
                onChange={(e) =>
                  setFormData({ ...formData, keterangan: e.target.value })
                }
              >
                <option value="">-- Pilih / Kosong --</option>
                <option value="NON-BAYAR">NON-BAYAR</option>
                <option value="BAYAR">BAYAR</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Jumlah Majlis
            </label>
            <input
              type="number"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
              value={formData.jumlahMajlis}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  jumlahMajlis: Number(e.target.value),
                })
              }
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-3.5 bg-brand-500 text-white font-semibold rounded-2xl shadow-md hover:bg-brand-600 transition text-center disabled:bg-slate-300"
          >
            {loading ? "Mengirim..." : "Kirim Pendaftaran"}
          </button>
        </form>
      </div>
    </div>
  );
}
