import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function PATCH(req, { params }) {
  await connectToDatabase();

  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params; // <- dynamic param from [id]
  const { role: newRole } = await req.json();

  const allowed = ["client", "worker", "admin"];
  if (!allowed.includes(newRole)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }

  // Prevent admin from removing their own admin role
  if (session.user.id === id && newRole !== "admin") {
    return NextResponse.json(
      { error: "You cannot remove your own admin role" },
      { status: 403 }
    );
  }

  // Prevent removing the last admin
  if (newRole !== "admin") {
    const adminCount = await User.countDocuments({ role: "admin" });
    const isTargetAdmin = await User.exists({ _id: id, role: "admin" });
    if (adminCount <= 1 && isTargetAdmin) {
      return NextResponse.json({ error: "Cannot remove the last admin" }, { status: 403 });
    }
  }

  const user = await User.findByIdAndUpdate(id, { role: newRole }, { new: true });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  return NextResponse.json({ message: "Role updated", user });
}