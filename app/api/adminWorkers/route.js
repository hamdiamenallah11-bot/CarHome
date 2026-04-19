import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectToDatabase } from "@/utils/mongodb";
import User from "@/models/User";
import Car from "@/models/Car";
import Task from "@/models/Task";
import { NextResponse } from "next/server";

export async function GET() {
  await connectToDatabase();
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const workers = await User.find({ role: "worker" }).select("fullName email role createdAt _id");

  const workerIds = workers.map(worker => worker._id);

  const tasks = await Task.find({ workerId: { $in: workerIds } })
    .populate('carId', 'name model')
    .select('workerId whatToDo whenToDoTo description completed onDoing createdAt');

  const tasksByWorker = tasks.reduce((acc, task) => {
    if (!acc[task.workerId]) {
      acc[task.workerId] = {
        completed: [],
        onDoing: []
      };
    }
    if (task.completed) {
      acc[task.workerId].completed.push(task);
    } else if (task.onDoing) {
      acc[task.workerId].onDoing.push(task);
    }
    return acc;
  }, {});

  const workersWithData = workers.map(worker => ({
    ...worker.toObject(),
    completedTasks: tasksByWorker[worker._id]?.completed || [],
    onGoingTasks: tasksByWorker[worker._id]?.onDoing || [],
    workerSince: worker.createdAt
  }));

  return NextResponse.json({ workers: workersWithData }, { status: 200 });
}
