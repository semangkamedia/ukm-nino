// src/app/dashboard/data/create/page.js
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import MemberForm from "@/components/MemberForm";

export default function CreateMemberPage() {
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
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/members`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("Data berhasil ditambahkan!");
        router.push("/dashboard/data");
      } else {
        const err = await res.json();
        alert(`Gagal menambah data: ${err.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat menyimpan data.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MemberForm
      formData={formData}
      setFormData={setFormData}
      onSubmit={handleCreate}
      saving={saving}
      title="Tambah Data Member"
    />
  );
}
