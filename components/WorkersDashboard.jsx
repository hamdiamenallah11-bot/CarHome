import { useState, useEffect } from "react";
import FreeTasks from "./FreeTasks";
import OnDoingTasks from "./OnDoingTasks";
import DoneTasks from "./DoneTasks";

export default function WorkersDashboard() {
  const [activeTab, setActiveTab] = useState("free");
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user session to pass workerId to DoneTasks
    const getSession = async () => {
      try {
        const res = await fetch("/api/auth/session");
        const session = await res.json();
        setUser(session?.user || null);
      } catch (error) {
        console.error("Failed to get session:", error);
      }
    };
    getSession();
  }, []);

  const tabs = [
    {
      id: "free",
      label: "Available Tasks",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      component: <FreeTasks />
    },
    {
      id: "active",
      label: "Active Tasks",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      component: <OnDoingTasks />
    },
    {
      id: "completed",
      label: "Completed Tasks",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      ),
      component: <DoneTasks workerId={user?._id} />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Workers Dashboard</h1>
          <p className="text-lg text-gray-600">Manage your tasks and track your progress</p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="sm:hidden">
            {/* Mobile dropdown */}
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              {tabs.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                </option>
              ))}
            </select>
          </div>
          <div className="hidden sm:block">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[600px]">
          {tabs.find((tab) => tab.id === activeTab)?.component}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>Need help? Contact your administrator for assistance.</p>
        </div>
      </div>
    </div>
  );
}