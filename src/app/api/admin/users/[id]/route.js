// src/app/api/admin/users/[id]/route.js
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function PATCH(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const { isApproved } = await request.json();
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { isApproved },
      { new: true },
    );
    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
