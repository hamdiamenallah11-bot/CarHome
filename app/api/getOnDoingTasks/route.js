import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Task from "@/models/Task";
import User from "@/models/User";
import Car from "@/models/Car";

export async function GET() {
  try {
    await connectToDatabase();

    const tasks = await Task.find({ onDoing: true })
      .populate("workerId", "fullName email")
      .populate("carId", "name model ownerName")
      .sort({ whenToDoTo: 1, whenToDoToTime: 1 })
      .lean();

    const response = tasks.map((task) => ({
      _id: task._id,
      whatToDo: task.whatToDo,
      description: task.description,
      dueDate: task.whenToDoTo ? new Date(task.whenToDoTo).toISOString().split("T")[0] : null,
      dueTime: task.whenToDoToTime || null,
      worker: task.workerId
        ? {
            _id: task.workerId._id,
            fullName: task.workerId.fullName,
            email: task.workerId.email,
          }
        : null,
      pinnedAt: task.updatedAt || task.createdAt,
      car: task.carId
        ? {
            _id: task.carId._id,
            name: task.carId.name,
            model: task.carId.model,
            ownerName: task.carId.ownerName,
          }
        : null,
      onDoing: task.onDoing,
      completed: task.completed,
    }));

    return NextResponse.json({ tasks: response }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Error fetching on doing tasks" }, { status: 500 });
  }
}
