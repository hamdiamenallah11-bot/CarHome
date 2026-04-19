import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Task from "@/models/Task";
import Car from "@/models/Car";

export async function PATCH(req) {
  try {
    const { taskId } = await req.json();
    if (!taskId) {
      return NextResponse.json({ error: "taskId is required" }, { status: 400 });
    }

    await connectToDatabase();
    const task = await Task.findByIdAndUpdate(
      taskId,
      { onDoing: true },
      { new: true }
    ).populate("carId", "name model ownerName");

    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ task }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Error updating task to onDoing" }, { status: 500 });
  }
}
