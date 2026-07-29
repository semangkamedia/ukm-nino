// src/app/dashboard/data/[id]/page.js
"use client";
import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import useSWR from "swr";
import MemberForm from "@/components/MemberForm";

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
  const [prevMember, setPrevMember] = useState(null);

  if (member && member !== prevMember) {
    setPrevMember(member);
    setFormData({
      ukm: member.ukm || 0,
      umkm: member.umkm || 0,
      nama: member.nama || "",
      jk: member.jk || "LK",
      status: member.status || "AL1",
      jenisTerbina: member.jenisTerbina || "NON-BINA",
      pemberdayaan: member.pemberdayaan || "NON-TUGAS",
      prosesAl3: member.prosesAl3 || "A",
      keterangan: member.keterangan || "NON-BAYAR",
      jumlahMajlis: member.jumlahMajlis || 0,
    });
  }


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
    <MemberForm
      formData={formData}
      setFormData={setFormData}
      onSubmit={handleUpdate}
      saving={saving}
      title="Edit Data Member"
    />
  );
}

