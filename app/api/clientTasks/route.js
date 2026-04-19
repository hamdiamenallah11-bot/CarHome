import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Task from "@/models/Task";
import User from "@/models/User";
import Car from "@/models/Car";

export async function GET(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const clientId = searchParams.get("clientId");

    if (!clientId) {
      return NextResponse.json({ error: "Client ID is required" }, { status: 400 });
    }

    const tasks = await Task.find({ clientId })
      .populate("workerId", "fullName email")
      .populate("carId", "name model ownerName")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ tasks }, { status: 200 });
  } catch (error) {
    console.error("Error fetching client tasks:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}