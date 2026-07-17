// src/app/api/members/route.js
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Member from "@/models/Member";

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const newMember = await Member.create(body);
    return NextResponse.json(newMember, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
