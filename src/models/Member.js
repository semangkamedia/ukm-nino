// src/models/Member.js
import mongoose from "mongoose";

const MemberSchema = new mongoose.Schema(
  {
    ukm: { type: Number, required: false, default: null },
    umkm: { type: Number, required: false, default: null },
    nama: { type: String, required: false, default: "" },
    jk: {
      type: String,
      enum: ["LK", "PR", "", null],
      required: false,
      default: "",
    },
    status: {
      type: String,
      enum: ["AL1", "AL2", "AL3", "", null],
      required: false,
      default: "",
    },
    jenisTerbina: {
      type: String,
      enum: ["HLQ", "SLM", "KLS", "NON-BINA", "", null],
      required: false,
      default: "",
    },
    pemberdayaan: {
      type: String,
      enum: [
        "AKK",
        "AKD",
        "AKE",
        "TRAINER",
        "MENTOR",
        "PETUGAS",
        "NON-TUGAS",
        "",
        null,
      ],
      required: false,
      default: "",
    },
    prosesAl3: {
      type: String,
      enum: ["A", "B", "C", "LULUS", "", null],
      required: false,
      default: "",
    },
    keterangan: {
      type: String,
      enum: ["BAYAR", "NON-BAYAR", "", null],
      required: false,
      default: "",
    },
    jumlahMajlis: { type: Number, required: false, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.models.Member || mongoose.model("Member", MemberSchema);
