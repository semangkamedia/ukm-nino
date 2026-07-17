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
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function DashboardSummary() {
  const { data, error, isLoading } = useSWR("/api/dashboard/stats", fetcher);

  if (isLoading)
    return (
      <div className="text-center py-20 text-sm text-slate-400">
        Memuat analisis data...
      </div>
    );
  if (error)
    return (
      <div className="text-center py-20 text-sm text-red-500">
        Gagal memuat rekap data.
      </div>
    );

  // Transformasi data untuk Chart.js[cite: 1]
  const totalStatus = data.statusCounts.reduce(
    (acc, curr) => acc + curr.count,
    0,
  );

  const umkmChartData = {
    labels: data.umkmCounts.map((item) => `UMKM ${item._id}`),
    datasets: [
      {
        label: "Jumlah Member",
        data: data.umkmCounts.map((item) => item.count),
        backgroundColor: "#8B5CF6",
        borderRadius: 8,
      },
    ],
  };

  const al3ChartData = {
    labels: data.al3Counts.map((item) => item._id),
    datasets: [
      {
        data: data.al3Counts.map((item) => item.count),
        backgroundColor: ["#DDD6FE", "#A78BFA", "#8B5CF6", "#6D28D9"],
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          Analisis Rekap Data
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Ringkasan performa matriks UMKM terbina
        </p>
      </div>

      {/* Grid Card Metrik[cite: 1] */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-100">
          <span className="text-xs font-semibold text-slate-400 block">
            Total Member
          </span>
          <span className="text-2xl font-bold text-brand-900 mt-1 block">
            {totalStatus}
          </span>
        </div>
        {data.statusCounts.map((item) => (
          <div
            key={item._id}
            className="bg-white p-5 rounded-3xl border border-slate-100"
          >
            <span className="text-xs font-semibold text-slate-400 block">
              Status {item._id}
            </span>
            <span className="text-2xl font-bold text-slate-800 mt-1 block">
              {item.count}
            </span>
          </div>
        ))}
      </div>

      {/* Grid Grafik Visual[cite: 1] */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Grafik Member per UMKM[cite: 1] */}
        <div className="lg:col-span-2 bg-white p-5 rounded-3xl border border-slate-100">
          <h3 className="text-sm font-bold text-slate-700 mb-4">
            Distribusi Member per UMKM
          </h3>
          <Bar data={umkmChartData} />
        </div>

        {/* Grafik Proses AL3[cite: 1] */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 mx-auto w-full">
          <h3 className="text-sm font-bold text-slate-700 mb-4">
            Proses Rekap AL3
          </h3>
          <Pie data={al3ChartData} />
        </div>
      </div>

      {/* Grid Majlis per UMKM[cite: 1] */}
      <div className="bg-white p-5 rounded-3xl border border-slate-100">
        <h3 className="text-sm font-bold text-slate-700 mb-4">
          Jumlah Majlis per UMKM
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {data.majlisPerUmkm.map((item) => (
            <div
              key={item._id}
              className="bg-brand-50 p-4 rounded-2xl text-center"
            >
              <span className="text-xs font-medium text-brand-600 block">
                UMKM {item._id}
              </span>
              <span className="text-xl font-bold text-brand-900 mt-0.5 block">
                {item.totalMajlis}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
