import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Car from "@/models/Car";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const clientId = searchParams.get('clientId');

    if (!clientId) {
      return NextResponse.json({ message: "Client ID is required" }, { status: 400 });
    }

    await connectToDatabase();
    const cars = await Car.find({ clientId }).select('name model ownerName');

    return NextResponse.json({ cars }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error fetching cars" }, { status: 500 });
  }
}