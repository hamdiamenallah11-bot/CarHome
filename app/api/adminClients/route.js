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

  const clients = await User.find({ role: "client" }).select("fullName email role createdAt _id");

  const clientIds = clients.map(client => client._id);

  const [cars, tasks] = await Promise.all([
    Car.find({ clientId: { $in: clientIds } }).select('clientId name model ownerName createdAt'),
    Task.find({ clientId: { $in: clientIds } }).populate('carId', 'name model').select('clientId whatToDo whenToDoTo description completed createdAt')
  ]);

  const carsByClient = cars.reduce((acc, car) => {
    if (!acc[car.clientId]) acc[car.clientId] = [];
    acc[car.clientId].push(car);
    return acc;
  }, {});

  const tasksByClient = tasks.reduce((acc, task) => {
    if (!acc[task.clientId]) acc[task.clientId] = [];
    acc[task.clientId].push(task);
    return acc;
  }, {});

  const clientsWithData = clients.map(client => ({
    ...client.toObject(),
    cars: carsByClient[client._id] || [],
    tasks: tasksByClient[client._id] || []
  }));

  return NextResponse.json({ clients: clientsWithData }, { status: 200 });
}