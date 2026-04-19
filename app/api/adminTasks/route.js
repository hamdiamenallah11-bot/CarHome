import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Task from "@/models/Task";
import Car from "@/models/Car";
import User from "@/models/User";

export async function GET() {
  try {
    await connectToDatabase();
    const tasks = await Task.find({})
      .populate("workerId", "fullName email")
      .populate("carId", "name model ownerName licensePlate ownerEmail")
      .sort({ createdAt: -1 })
      .lean();

    const response = tasks.map((task) => ({
      _id: task._id,
      whatToDo: task.whatToDo,
      description: task.description,
      whenToDoTo: task.whenToDoTo,
      whenToDoToTime: task.whenToDoToTime,
      onDoing: task.onDoing,
      completed: task.completed,
      workerName: task.workerId?.fullName || null,
      workerEmail: task.workerId?.email || null,
      carName: task.carId?.name || null,
      carModel: task.carId?.model || null,
      carOwnerName: task.carId?.ownerName || null,
      carOwnerEmail: task.carId?.ownerEmail || null,
      licensePlate: task.carId?.licensePlate || null,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    }));

    return NextResponse.json({ tasks: response }, { status: 200 });
  } catch (error) {
    console.error("Error fetching admin tasks:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}