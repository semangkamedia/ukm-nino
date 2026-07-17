// src/app/api/members/[id]/route.js
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Member from "@/models/Member";

// Ambil detail data member
export async function GET(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const member = await Member.findById(id);
    if (!member)
      return NextResponse.json(
        { error: "Data tidak ditemukan" },
        { status: 404 },
      );
    return NextResponse.json(member, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Update data member
export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const updatedMember = await Member.findByIdAndUpdate(id, body, {
      new: true,
    });
    return NextResponse.json(updatedMember, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Hapus data member
export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const deletedMember = await Member.findByIdAndDelete(id);
    if (!deletedMember) {
      return NextResponse.json(
        { error: "Data tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json({ message: "Data berhasil dihapus" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
