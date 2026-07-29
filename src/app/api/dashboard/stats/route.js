// src/app/api/dashboard/stats/route.js
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Member from "@/models/Member";

export async function GET() {
  try {
    await dbConnect();

    // 1. Card Jumlah STATUS & Total
    const statusCounts = await Member.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    // 2. Grafik jumlah member per UMKM
    const umkmCounts = await Member.aggregate([
      { $group: { _id: "$umkm", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    // 3. Grafik PROSES AL3
    const al3Counts = await Member.aggregate([
      { $group: { _id: "$prosesAl3", count: { $sum: 1 } } },
    ]);

    // 4. Grafik PEMBERDAYAAN
    const pemberdayaanCounts = await Member.aggregate([
      { $group: { _id: "$pemberdayaan", count: { $sum: 1 } } },
    ]);

    // 5. Card Jumlah JENIS TERBINA
    const terbinaCounts = await Member.aggregate([
      { $group: { _id: "$jenisTerbina", count: { $sum: 1 } } },
    ]);

    // 6. Card JUMLAH MAJLIS per UMKM
    const majlisPerUmkm = await Member.aggregate([
      { $group: { _id: "$umkm", totalMajlis: { $sum: "$jumlahMajlis" } } },
      { $sort: { _id: 1 } },
    ]);

    // 7. Grafik KETERANGAN: BAYAR vs NON-BAYAR
    const keteranganCounts = await Member.aggregate([
      { $group: { _id: "$keterangan", count: { $sum: 1 } } },
    ]);

    // 8. Breakdown Terbina per UMKM, Status & JK
    const terbinaByGroup = await Member.aggregate([
      {
        $group: {
          _id: {
            umkm: "$umkm",
            status: "$status",
            jk: "$jk",
            jenisTerbina: "$jenisTerbina",
          },
          count: { $sum: 1 },
        },
      },
    ]);

    // 9. Breakdown Keterangan per Status & JK
    const keteranganByGroup = await Member.aggregate([
      {
        $group: {
          _id: {
            status: "$status",
            jk: "$jk",
            keterangan: "$keterangan",
          },
          count: { $sum: 1 },
        },
      },
    ]);

    return NextResponse.json({
      statusCounts,
      umkmCounts,
      al3Counts,
      pemberdayaanCounts,
      terbinaCounts,
      majlisPerUmkm,
      keteranganCounts,
      terbinaByGroup,
      keteranganByGroup,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

