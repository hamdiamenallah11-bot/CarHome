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
      return NextResponse.json(
        { error: "clientId query parameter is required" },
        { status: 400 }
      );
    }

    const tasks = await Task.find({
      clientId,
      $or: [
        { completed: true },
        { onDoing: true }
      ]
    })
      .populate("workerId", "fullName email")
      .populate("carId", "name model ownerName licensePlate")
      .sort({ whenToDoTo: -1, whenToDoToTime: -1 })
      .lean();

    const response = tasks.map((task) => ({
      _id: task._id,
      whatToDo: task.whatToDo,
      description: task.description,
      whenToDoTo: task.whenToDoTo,
      whenToDoToTime: task.whenToDoToTime,
      completed: task.completed,
      onDoing: task.onDoing,
      worker: task.workerId ? {
        _id: task.workerId._id,
        fullName: task.workerId.fullName,
        email: task.workerId.email,
      } : null,
      car: task.carId ? {
        _id: task.carId._id,
        name: task.carId.name,
        model: task.carId.model,
        ownerName: task.carId.ownerName,
        licensePlate: task.carId.licensePlate,
      } : null,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    }));

    return NextResponse.json({ tasks: response }, { status: 200 });
  } catch (error) {
    console.error("Error fetching task history:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
