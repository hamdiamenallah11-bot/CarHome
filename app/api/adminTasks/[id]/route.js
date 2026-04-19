import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Task from "@/models/Task";
import Car from "@/models/Car";
import User from "@/models/User";

export async function GET(request, { params }) {
  try {
    await connectToDatabase();

    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: "Task ID is required" }, { status: 400 });
    }

    const task = await Task.findById(id)
      .populate("workerId", "fullName email role")
      .populate("clientId", "fullName email role")
      .populate("carId", "name model ownerName ownerEmail licensePlate")
      .lean();

    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    const response = {
      _id: task._id,
      whatToDo: task.whatToDo,
      description: task.description,
      whenToDoTo: task.whenToDoTo,
      whenToDoToTime: task.whenToDoToTime,
      onDoing: task.onDoing,
      completed: task.completed,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      worker: task.workerId
        ? {
            _id: task.workerId._id,
            fullName: task.workerId.fullName,
            email: task.workerId.email,
            role: task.workerId.role,
          }
        : null,
      client: task.clientId
        ? {
            _id: task.clientId._id,
            fullName: task.clientId.fullName,
            email: task.clientId.email,
            role: task.clientId.role,
          }
        : null,
      car: task.carId
        ? {
            _id: task.carId._id,
            name: task.carId.name,
            model: task.carId.model,
            ownerName: task.carId.ownerName,
            ownerEmail: task.carId.ownerEmail,
            licensePlate: task.carId.licensePlate,
          }
        : null,
    };

    return NextResponse.json({ task: response }, { status: 200 });
  } catch (error) {
    console.error("Error fetching admin task detail:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
