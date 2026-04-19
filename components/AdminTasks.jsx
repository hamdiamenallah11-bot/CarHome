"use client";
import { useEffect, useState } from "react";

export default function AdminTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [detailsById, setDetailsById] = useState({});
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [loadingDetailId, setLoadingDetailId] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/adminTasks");
      if (!res.ok) throw new Error("Unable to fetch tasks");
      const data = await res.json();
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.message || "Error loading tasks");
    } finally {
      setLoading(false);
    }
  };

  const fetchTaskDetail = async (taskId) => {
    setLoadingDetailId(taskId);
    try {
      const res = await fetch(`/api/adminTasks/${taskId}`);
      if (!res.ok) throw new Error("Unable to fetch task details");
      const data = await res.json();
      if (data.task) {
        setDetailsById((prev) => ({ ...prev, [taskId]: data.task }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDetailId(null);
    }
  };

  const toggleDetails = async (taskId) => {
    if (activeTaskId === taskId) {
      setActiveTaskId(null);
      return;
    }

    setActiveTaskId(taskId);
    if (!detailsById[taskId]) {
      await fetchTaskDetail(taskId);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-6">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading tasks...</span>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">All Tasks</h2>
        <p className="text-gray-600">Manage and monitor all tasks in the system.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="text-red-800">{error}</span>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tasks.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks found</h3>
            <p className="mt-1 text-sm text-gray-500">Tasks will appear here once they are created.</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div key={task._id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{task.whatToDo}</h3>
                    {task.description && (
                      <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                    )}
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      task.completed ? 'bg-green-100' :
                      task.onDoing ? 'bg-yellow-100' : 'bg-blue-100'
                    }`}>
                      {task.completed ? (
                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      ) : task.onDoing ? (
                        <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Due: {task.whenToDoTo ? new Date(task.whenToDoTo).toLocaleDateString() : "N/A"} at {task.whenToDoToTime || "N/A"}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Worker: {task.workerId?.fullName || "Unassigned"}
                  </div>
                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <span className="font-medium text-gray-900">Car:</span>
                        <span className="ml-1 text-gray-700">{task.carId?.name || "Unknown"} {task.carId?.model || ""}</span>
                      </div>
                      <button
                        onClick={() => toggleDetails(task._id)}
                        className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
                      >
                        {activeTaskId === task._id ? "Hide details" : "View details"}
                      </button>
                    </div>
                    <div className="flex items-center text-sm mt-1">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="text-gray-600">Owner: {task.carId?.ownerName || "Unknown"}</span>
                    </div>
                  </div>

                  {activeTaskId === task._id && (
                    <div className="mt-4 rounded-lg bg-gray-50 p-4 border border-gray-200">
                      {loadingDetailId === task._id ? (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600" />
                          Loading details...
                        </div>
                      ) : (
                        (() => {
                          const detail = detailsById[task._id];
                          if (!detail) {
                            return <p className="text-sm text-gray-600">Unable to load details.</p>;
                          }

                          return (
                            <div className="space-y-3 text-sm text-gray-700">
                              <div className="grid gap-3 sm:grid-cols-2">
                                <div>
                                  <p className="font-semibold text-gray-900">Client</p>
                                  <p>{detail.client?.fullName || "Unknown"}</p>
                                  <p className="text-gray-500">{detail.client?.email || "No email"}</p>
                                  <p className="text-gray-500 capitalize">{detail.client?.role || "Client"}</p>
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900">Assigned Worker</p>
                                  <p>{detail.worker?.fullName || "Unassigned"}</p>
                                  {detail.worker?.email && <p className="text-gray-500">{detail.worker.email}</p>}
                                  {detail.worker?.role && <p className="text-gray-500 capitalize">{detail.worker.role}</p>}
                                </div>
                              </div>

                              <div className="grid gap-3 sm:grid-cols-2">
                                <div>
                                  <p className="font-semibold text-gray-900">Car Details</p>
                                  <p>{detail.car?.name || "Unknown"} {detail.car?.model || ""}</p>
                                  <p className="text-gray-500">License: {detail.car?.licensePlate || "N/A"}</p>
                                  <p className="text-gray-500">Owner: {detail.car?.ownerName || "Unknown"}</p>
                                  {detail.car?.ownerEmail && <p className="text-gray-500">{detail.car.ownerEmail}</p>}
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900">Task Metadata</p>
                                  <p>Status: {detail.completed ? "Completed" : detail.onDoing ? "In Progress" : "Pending"}</p>
                                  <p>Created: {detail.createdAt ? new Date(detail.createdAt).toLocaleString() : "N/A"}</p>
                                  <p>Updated: {detail.updatedAt ? new Date(detail.updatedAt).toLocaleString() : "N/A"}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })()
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}