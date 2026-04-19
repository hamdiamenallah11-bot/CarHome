"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function AdminWorkers() {
  const [workers, setWorkers] = useState([]);
  const [expandedTasks, setExpandedTasks] = useState({});
  const [expandedCars, setExpandedCars] = useState({});
  const { data: session } = useSession();

  useEffect(() => {
    const fetchWorkers = async () => {
      const res = await fetch("/api/adminWorkers");
      if (res.ok) {
        const data = await res.json();
        setWorkers(data.workers || []);
      }
    };
    if (session?.user?.role === "admin") {
      fetchWorkers();
    }
  }, [session]);

  if (!session || session.user.role !== "admin") {
    return <p>Access denied!</p>;
  }

  const toggleTasks = (workerId) => {
    setExpandedTasks((prev) => ({
      ...prev,
      [workerId]: !prev[workerId],
    }));
  };

  const toggleCars = (workerId) => {
    setExpandedCars((prev) => ({
      ...prev,
      [workerId]: !prev[workerId],
    }));
  };

  const getCarsForWorker = (worker) => {
    const allTasks = [...worker.completedTasks, ...worker.onGoingTasks];
    const carsMap = new Map();
    allTasks.forEach((task) => {
      if (task.carId && !carsMap.has(task.carId._id)) {
        carsMap.set(task.carId._id, task.carId);
      }
    });
    return Array.from(carsMap.values());
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Workers Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {workers.map((worker) => {
          const cars = getCarsForWorker(worker);
          return (
            <div key={worker._id} className="border rounded-lg p-4 shadow-md bg-white">
              <h3 className="text-lg font-semibold">{worker.fullName}</h3>
              <p className="text-gray-600">{worker.email}</p>
              <p className="text-sm text-gray-500">Role: {worker.role}</p>
              <p className="text-sm">Worker Since: {new Date(worker.workerSince).toLocaleDateString()}</p>
              <p className="text-sm font-medium">Tasks Done: {worker.completedTasks.length}</p>
              <p className="text-sm font-medium">Tasks On Going: {worker.onGoingTasks.length}</p>
              <p className="text-sm font-medium">Cars Worked On: {cars.length}</p>
              
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => toggleTasks(worker._id)}
                  className="bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-1 text-sm"
                >
                  📋 Tasks
                </button>
                <button
                  onClick={() => toggleCars(worker._id)}
                  className="bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1 text-sm"
                >
                  🚗 Cars
                </button>
              </div>

              {expandedTasks[worker._id] && (
                <div className="mt-4 border-t pt-3">
                  <h4 className="font-semibold mb-2">Tasks</h4>
                  
                  <div className="mb-3">
                    <p className="text-sm font-semibold text-green-600">Completed ({worker.completedTasks.length})</p>
                    <ul className="space-y-1 ml-2">
                      {worker.completedTasks.map((task) => (
                        <li key={task._id} className="text-xs bg-green-50 p-2 rounded">
                          <p><strong>{task.whatToDo}</strong></p>
                          <p>Car: {task.carId?.name} {task.carId?.model}</p>
                          <p>Due: {new Date(task.whenToDoTo).toLocaleDateString()}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-orange-600">On Going ({worker.onGoingTasks.length})</p>
                    <ul className="space-y-1 ml-2">
                      {worker.onGoingTasks.map((task) => (
                        <li key={task._id} className="text-xs bg-orange-50 p-2 rounded">
                          <p><strong>{task.whatToDo}</strong></p>
                          <p>Car: {task.carId?.name} {task.carId?.model}</p>
                          <p>Due: {new Date(task.whenToDoTo).toLocaleDateString()}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {expandedCars[worker._id] && (
                <div className="mt-4 border-t pt-3">
                  <h4 className="font-semibold mb-2">Cars ({cars.length})</h4>
                  <ul className="space-y-1">
                    {cars.map((car) => (
                      <li key={car._id} className="text-sm bg-gray-50 p-2 rounded">
                        <p><strong>{car.name}</strong> {car.model}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
