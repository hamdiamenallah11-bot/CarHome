"use client";


import { useSession } from "next-auth/react";
import AdminsDashboard from "@/components/AdminsDashboard";
import ClientsDashboard from "@/components/ClientsDashboard";
import WorkersDashboard from "@/components/WorkersDashboard";
import MainHeader from "@/components/MainHeader";

export default function MainPage() {
  const { data: session } = useSession();

  if (!session) {
    return <div>Loading...</div>;
  }

  const userRole = session.user?.role;

  return (
    <div>
      <MainHeader />
      {userRole === "admin" && <AdminsDashboard />}
      {userRole === "client" && <ClientsDashboard />}
      {userRole === "worker" && <WorkersDashboard />}
    </div>
  );
}