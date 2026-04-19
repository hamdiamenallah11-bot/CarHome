"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [expandedCars, setExpandedCars] = useState({});
  const [expandedTasks, setExpandedTasks] = useState({});
  const { data: session } = useSession();

  useEffect(() => {
    const fetchClients = async () => {
      const res = await fetch("/api/adminClients");
      if (res.ok) {
        const data = await res.json();
        setClients(data.clients || []);
      }
    };
    if (session?.user?.role === "admin") {
      fetchClients();
    }
  }, [session]);

  if (!session || session.user.role !== "admin") {
    return <p>Access denied!</p>;
  }

  const toggleCars = (clientId) => {
    setExpandedCars((prev) => ({
      ...prev,
      [clientId]: !prev[clientId],
    }));
  };

  const toggleTasks = (clientId) => {
    setExpandedTasks((prev) => ({
      ...prev,
      [clientId]: !prev[clientId],
    }));
  };

  const getCarById = (client, carId) => {
    if (!carId) return null;
    return client.cars.find((car) => car._id.toString() === carId.toString());
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Clients Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clients.map((client) => (
          <div key={client._id} className="border rounded-lg p-4 shadow-md bg-white">
            <h3 className="text-lg font-semibold">{client.fullName}</h3>
            <p className="text-gray-600">{client.email}</p>
            <p className="text-sm text-gray-500">Role: {client.role}</p>
            <p className="text-sm">Cars: {client.cars.length}</p>
            <p className="text-sm">Tasks: {client.tasks.length}</p>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => toggleCars(client._id)}
                className="bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-1"
              >
                🚗 Cars
              </button>
              <button
                onClick={() => toggleTasks(client._id)}
                className="bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1"
              >
                📋 Tasks
              </button>
            </div>
            {expandedCars[client._id] && (
              <div className="mt-4">
                <h4 className="font-semibold">Cars:</h4>
                <ul className="list-disc list-inside">
                  {client.cars.map((car) => (
                    <li key={car._id}>
                      {car.name} {car.model} ({car.ownerName})
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {expandedTasks[client._id] && (
              <div className="mt-4">
                <h4 className="font-semibold">Tasks:</h4>
                <ul className="space-y-2">
                  {client.tasks.map((task) => (
                    <li key={task._id} className="border rounded p-2 bg-gray-50">
                      <p><strong>What to do:</strong> {task.whatToDo}</p>
                      <p><strong>Due Date:</strong> {new Date(task.whenToDoTo).toLocaleDateString()}</p>
                      <p><strong>Car:</strong> {task.carId ? `${task.carId.name} ${task.carId.model}` : 'Unknown'}</p>
                      <p><strong>Description:</strong> {task.description || 'N/A'}</p>
                      <p><strong>Completed:</strong> {task.completed ? 'Yes' : 'No'}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}