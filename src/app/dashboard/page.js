// src/app/dashboard/page.js
"use client";
import useSWR from "swr";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const fetcher = (url) => fetch(url).then((res) => res.json());

// Helper untuk mengambil count secara aman dari array agregasi MongoDB
const getCount = (arr, id) => {
  if (!Array.isArray(arr)) return 0;
  const found = arr.find((item) => String(item._id) === String(id));
  return found ? found.count || 0 : 0;
};

// Konfigurasi umum opsi Chart agar responsif dan bersih
const defaultBarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        font: {
          family: "inherit",
          size: 11,
          weight: "500",
        },
        usePointStyle: true,
        padding: 16,
      },
    },
    tooltip: {
      backgroundColor: "#1E293B",
      titleFont: { size: 12, weight: "600" },
      bodyFont: { size: 12 },
      padding: 10,
      cornerRadius: 10,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { font: { size: 11, family: "inherit" }, color: "#64748B" },
    },
    y: {
      grid: { color: "#F1F5F9" },
      ticks: { font: { size: 11, family: "inherit" }, color: "#64748B" },
      beginAtZero: true,
    },
  },
};

const defaultPieOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        font: {
          family: "inherit",
          size: 11,
          weight: "500",
        },
        usePointStyle: true,
        padding: 14,
      },
    },
    tooltip: {
      backgroundColor: "#1E293B",
      titleFont: { size: 12, weight: "600" },
      bodyFont: { size: 12 },
      padding: 10,
      cornerRadius: 10,
    },
  },
};

export default function DashboardSummary() {
  const { data, error, isLoading } = useSWR("/api/dashboard/stats", fetcher);

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-[400px] text-sm text-slate-400">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <span>Memuat analisis data...</span>
        </div>
      </div>
    );

  if (error || !data)
    return (
      <div className="text-center py-20 text-sm text-red-500 bg-white rounded-3xl border border-red-100 p-6">
        Gagal memuat rekap data. Silakan coba muat ulang halaman.
      </div>
    );

  // --- 1. Perhitungan Jumlah Total Member ---
  const totalMember = (data.statusCounts || []).reduce(
    (acc, curr) => acc + (curr.count || 0),
    0
  );

  // --- 2. Data untuk Chart 1: Bar Jumlah Member per UMKM & Total ---
  const umkmLabels = (data.umkmCounts || []).map((item) => `UMKM ${item._id}`);
  const umkmCountsData = (data.umkmCounts || []).map((item) => item.count || 0);

  const barUmkmData = {
    labels: umkmLabels,
    datasets: [
      {
        label: "Jumlah Member",
        data: umkmCountsData,
        backgroundColor: "#6366F1",
        hoverBackgroundColor: "#4F46E5",
        borderRadius: 8,
      },
    ],
  };

  // --- 3. Data untuk Chart 2: Pie PROSES AL3 (A, B, C, LULUS) ---
  const al3Categories = ["A", "B", "C", "LULUS"];
  const pieAl3Data = {
    labels: al3Categories,
    datasets: [
      {
        data: al3Categories.map((cat) => getCount(data.al3Counts, cat)),
        backgroundColor: ["#F59E0B", "#3B82F6", "#8B5CF6", "#10B981"],
        borderWidth: 2,
        borderColor: "#FFFFFF",
      },
    ],
  };

  // --- 4. Data untuk Chart 3: Bar PEMBERDAYAAN Lengkap ---
  const pemberdayaanCategories = [
    "AKK",
    "AKD",
    "AKE",
    "PETUGAS",
    "TRAINER",
    "MENTOR",
    "NON-TUGAS",
  ];
  const barPemberdayaanData = {
    labels: pemberdayaanCategories,
    datasets: [
      {
        label: "Jumlah Member per Pemberdayaan",
        data: pemberdayaanCategories.map((cat) =>
          getCount(data.pemberdayaanCounts, cat)
        ),
        backgroundColor: [
          "#0EA5E9",
          "#0284C7",
          "#0369A1",
          "#10B981",
          "#059669",
          "#8B5CF6",
          "#94A3B8",
        ],
        borderRadius: 8,
      },
    ],
  };

  // --- 5. Data untuk Chart 4: Doughnut JENIS TERBINA ---
  const terbinaCategories = ["HLQ", "SLM", "KLS", "NON-BINA"];
  const donutTerbinaData = {
    labels: terbinaCategories,
    datasets: [
      {
        data: terbinaCategories.map((cat) => getCount(data.terbinaCounts, cat)),
        backgroundColor: ["#EC4899", "#8B5CF6", "#3B82F6", "#CBD5E1"],
        borderWidth: 2,
        borderColor: "#FFFFFF",
      },
    ],
  };

  // --- 6. Data untuk Chart 5: Bar PEMBERDAYAAN Pilihan & AL3 ---
  const pemberdayaanSelectedLabels = [
    "PETUGAS",
    "TRAINER",
    "MENTOR",
    "STATUS AL3",
    "NON-TUGAS",
  ];
  const pemberdayaanSelectedValues = [
    getCount(data.pemberdayaanCounts, "PETUGAS"),
    getCount(data.pemberdayaanCounts, "TRAINER"),
    getCount(data.pemberdayaanCounts, "MENTOR"),
    getCount(data.statusCounts, "AL3"),
    getCount(data.pemberdayaanCounts, "NON-TUGAS"),
  ];
  const barPemberdayaanSelectedData = {
    labels: pemberdayaanSelectedLabels,
    datasets: [
      {
        label: "Jumlah",
        data: pemberdayaanSelectedValues,
        backgroundColor: ["#10B981", "#059669", "#047857", "#6366F1", "#94A3B8"],
        borderRadius: 8,
      },
    ],
  };

  // --- 7. Data untuk Chart 6: Doughnut KETERANGAN ---
  const keteranganCategories = ["BAYAR", "NON-BAYAR"];
  const donutKeteranganData = {
    labels: keteranganCategories,
    datasets: [
      {
        data: keteranganCategories.map((cat) =>
          getCount(data.keteranganCounts, cat)
        ),
        backgroundColor: ["#10B981", "#F43F5E"],
        borderWidth: 2,
        borderColor: "#FFFFFF",
      },
    ],
  };

  // --- 8. Data untuk Chart 7: Bar JUMLAH MAJLIS per UMKM ---
  const majlisLabels = (data.majlisPerUmkm || []).map(
    (item) => `UMKM ${item._id}`
  );
  const majlisValues = (data.majlisPerUmkm || []).map(
    (item) => item.totalMajlis || 0
  );
  const barMajlisData = {
    labels: majlisLabels,
    datasets: [
      {
        label: "Total Majlis",
        data: majlisValues,
        backgroundColor: "#14B8A6",
        hoverBackgroundColor: "#0D9488",
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Dasbor */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Dashboard Analisis & Rekap Data
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Pantau statistik performa UMKM, status keanggotaan, dan pembinaan secara real-time
          </p>
        </div>
        <div className="px-3.5 py-1.5 bg-brand-50 text-brand-600 rounded-2xl text-xs font-semibold self-start sm:self-center border border-brand-100">
          Total Aktif: <span className="font-bold">{totalMember} Member</span>
        </div>
      </div>

      {/* ======================= SESI 1: REKAP STATUS ======================= */}
      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Rekap Jumlah Status Member
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Status AL1", count: getCount(data.statusCounts, "AL1"), color: "bg-blue-50/70 text-blue-700 border-blue-100" },
            { label: "Status AL2", count: getCount(data.statusCounts, "AL2"), color: "bg-indigo-50/70 text-indigo-700 border-indigo-100" },
            { label: "Status AL3", count: getCount(data.statusCounts, "AL3"), color: "bg-purple-50/70 text-purple-700 border-purple-100" },
            { label: "Total Member", count: totalMember, color: "bg-emerald-50/70 text-emerald-800 border-emerald-100 font-extrabold" },
          ].map((card, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-3xl border transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:shadow-md ${card.color}`}
            >
              <span className="text-xs font-semibold block opacity-80">
                {card.label}
              </span>
              <span className="text-2xl font-bold mt-1.5 block">
                {card.count.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ======================= SESI 2: GRAFIK MEMBER & PROSES AL3 ======================= */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Bar Chart: Jumlah Member per UMKM & Total */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Jumlah Member per UMKM
              </h3>
              <p className="text-xs text-slate-400">
                Distribusi jumlah member di masing-masing kelompok UMKM (Total: {totalMember})
              </p>
            </div>
          </div>
          <div className="h-64">
            <Bar data={barUmkmData} options={defaultBarOptions} />
          </div>
        </div>

        {/* Pie Chart: Proses AL3 (A, B, C, LULUS) */}
        <div className="md:col-span-1 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Grafik Proses AL3
            </h3>
            <p className="text-xs text-slate-400">
              Proposi kemajuan proses keanggotaan AL3
            </p>
          </div>
          <div className="h-64 mt-2">
            <Pie data={pieAl3Data} options={defaultPieOptions} />
          </div>
        </div>
      </section>

      {/* ======================= SESI 3: GRAFIK PEMBERDAYAAN ======================= */}
      <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-800">
            Grafik Pemberdayaan Member
          </h3>
          <p className="text-xs text-slate-400">
            Sebaran member berdasarkan kategori AKK, AKD, AKE, petugas, trainer, mentor, dan non-tugas
          </p>
        </div>
        <div className="h-72">
          <Bar data={barPemberdayaanData} options={defaultBarOptions} />
        </div>
      </section>

      {/* ======================= SESI 4: REKAP JENIS TERBINA ======================= */}
      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Rekap Jumlah Jenis Terbina
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "HLQ", count: getCount(data.terbinaCounts, "HLQ"), color: "bg-pink-50/70 text-pink-700 border-pink-100" },
            { label: "SLM", count: getCount(data.terbinaCounts, "SLM"), color: "bg-violet-50/70 text-violet-700 border-violet-100" },
            { label: "KLS", count: getCount(data.terbinaCounts, "KLS"), color: "bg-sky-50/70 text-sky-700 border-sky-100" },
            { label: "Total Terbina", count: totalMember, color: "bg-slate-900 text-white border-slate-800" },
          ].map((card, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-3xl border transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:shadow-md ${card.color}`}
            >
              <span className="text-xs font-semibold block opacity-80">
                {card.label}
              </span>
              <span className="text-2xl font-bold mt-1.5 block">
                {card.count.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ======================= SESI 5: DONUT TERBINA & BAR PEMBERDAYAAN PILIHAN ======================= */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Donut Chart: Jenis Terbina */}
        <div className="md:col-span-1 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Grafik Jenis Terbina
            </h3>
            <p className="text-xs text-slate-400">
              HLQ, SLM, KLS, & total tiap UMKM group by STATUS & JK
            </p>
          </div>
          <div className="h-64 mt-2">
            <Doughnut data={donutTerbinaData} options={defaultPieOptions} />
          </div>
        </div>

        {/* Bar Chart: Pemberdayaan Pilihan */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Rekap Pemberdayaan & Status AL3
            </h3>
            <p className="text-xs text-slate-400">
              Perbandingan jumlah PETUGAS, TRAINER, MENTOR, STATUS AL3 & PEMBERDAYAAN NON-TUGAS
            </p>
          </div>
          <div className="h-64">
            <Bar
              data={barPemberdayaanSelectedData}
              options={defaultBarOptions}
            />
          </div>
        </div>
      </section>

      {/* ======================= SESI 6: DONUT KETERANGAN & BAR MAJLIS ======================= */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Donut Chart: Keterangan BAYAR vs NON-BAYAR */}
        <div className="md:col-span-1 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Grafik Keterangan
            </h3>
            <p className="text-xs text-slate-400">
              Proposi BAYAR vs NON-BAYAR per STATUS & JK
            </p>
          </div>
          <div className="h-64 mt-2">
            <Doughnut data={donutKeteranganData} options={defaultPieOptions} />
          </div>
        </div>

        {/* Bar Chart: Jumlah Majlis per UMKM */}
        <div className="md:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Jumlah Majlis per UMKM
            </h3>
            <p className="text-xs text-slate-400">
              Total capaian jumlah majlis di setiap kelompok UMKM
            </p>
          </div>
          <div className="h-64">
            <Bar data={barMajlisData} options={defaultBarOptions} />
          </div>
        </div>
      </section>
    </div>
  );
}
