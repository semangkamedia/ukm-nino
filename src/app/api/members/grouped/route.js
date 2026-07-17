// src/app/api/members/grouped/route.js
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Member from "@/models/Member";

export async function GET() {
  try {
    await dbConnect();
    const members = await Member.find({}).lean();

    // Mengelompokkan data berdasarkan properti 'umkm'[cite: 1]
    const grouped = members.reduce((acc, item) => {
      const key = item.umkm;
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});

    return NextResponse.json(grouped, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
