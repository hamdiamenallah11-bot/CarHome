import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Task from "@/models/Task";
import Car from "@/models/Car";

export async function GET() {
  try {
    await connectToDatabase();

    const tasks = await Task.find({ completed: false, onDoing: false })
      .populate("carId", "name model ownerName")
      .sort({ whenToDoTo: 1, whenToDoToTime: 1 })
      .lean();

    const response = tasks.map((task) => ({
      ...task,
      dueDate: task.whenToDoTo ? new Date(task.whenToDoTo).toISOString().split("T")[0] : null,
      dueTime: task.whenToDoToTime || null,
    }));

    return NextResponse.json({ tasks: response }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Error fetching free tasks" }, { status: 500 });
  }
}
