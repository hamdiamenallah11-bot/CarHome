import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Car from "@/models/Car";
import User from "@/models/User";

export async function GET() {
  try {
    await connectToDatabase();
    const cars = await Car.find({})
      .populate("clientId", "fullName email")
      .sort({ createdAt: -1 })
      .lean();

    // Transform the data to match component expectations
    const transformedCars = cars.map(car => ({
      _id: car._id,
      name: car.name,
      model: car.model,
      licensePlate: car.licensePlate,
      ownerName: car.ownerId?.fullName || car.ownerName,
      ownerEmail: car.ownerId?.email || "",
      createdAt: car.createdAt,
      tasks: car.tasks || []
    }));

    return NextResponse.json({ cars: transformedCars }, { status: 200 });
  } catch (error) {
    console.error("Error fetching admin cars:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}