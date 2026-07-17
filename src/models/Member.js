// src/models/Member.js
import mongoose from "mongoose";

const MemberSchema = new mongoose.Schema(
  {
    ukm: { type: Number, required: true },
    umkm: { type: Number, required: true },
    nama: { type: String, required: true },
    jk: { type: String, enum: ["LK", "PR"], required: true },
    status: { type: String, enum: ["AL1", "AL2", "AL3"], required: true },
    jenisTerbina: {
      type: String,
      enum: ["HLQ", "SLM", "KLS", "NON-BINA"],
      required: true,
    },
    pemberdayaan: {
      type: String,
      enum: ["AKK", "AKD", "AKE", "TRAINER", "MENTOR", "PETUGAS", "NON-TUGAS"],
      required: true,
    },
    prosesAl3: { type: String, enum: ["A", "B", "C", "LULUS"], required: true },
    keterangan: { type: String, enum: ["BAYAR", "NON-BAYAR"], required: true },
    jumlahMajlis: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.models.Member || mongoose.model("Member", MemberSchema);
