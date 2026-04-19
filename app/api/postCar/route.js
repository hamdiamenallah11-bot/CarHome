import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Car from "@/models/Car";
export async function POST(req) {
  try {
     const { ownerName, carName, carModel, clientId } = await req.json();
      await connectToDatabase();
      const car = await Car.create({ name: carName, model: carModel, ownerName, clientId });
      return NextResponse.json({ car }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error adding car" }, { status: 500 });
  }
 
}