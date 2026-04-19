import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Task from "@/models/Task";
import User from "@/models/User";
import Car from "@/models/Car";

export async function GET(request) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const workerId = searchParams.get("workerId");

    let query = { completed: true };
    if (workerId) {
      query.workerId = workerId;
    }

    const tasks = await Task.find(query)
      .populate("workerId", "fullName email")
      .populate("carId", "name model ownerName")
      .sort({ whenToDoTo: -1, whenToDoToTime: -1 })
      .lean();

    const response = tasks.map((task) => ({
      _id: task._id,
      whatToDo: task.whatToDo,
      description: task.description,
      dueDate: task.whenToDoTo,
      dueTime: task.whenToDoToTime,
      workerName: task.workerId?.fullName || "Unknown Worker",
      workerEmail: task.workerId?.email || "",
      carName: task.carId?.name || "Unknown Car",
      carModel: task.carId?.model || "",
      ownerName: task.carId?.ownerName || "Unknown Owner",
      completed: task.completed,
      onDoing: task.onDoing,
    }));

    return NextResponse.json({ tasks: response }, { status: 200 });
  } catch (error) {
    console.error("Error fetching completed tasks:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}