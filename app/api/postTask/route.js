import { NextResponse } from "next/server";
import { connectToDatabase } from "@/utils/mongodb";
import Task from "@/models/Task";

export async function POST(req) {
  try {
    const { carId, clientId, workerId, whatToDo, whenToDoTo, whenToDoToTime, description } = await req.json();

    if (!carId || !clientId || !whatToDo || !whenToDoTo || !whenToDoToTime) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    await connectToDatabase();
    const task = await Task.create({
      carId,
      clientId,
      workerId,
      whatToDo,
      whenToDoTo,
      whenToDoToTime,
      description,
    });

    return NextResponse.json({ task, message: "Task added successfully" }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error adding task" }, { status: 500 });
  }
}