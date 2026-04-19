"use client";
import { useEffect, useState } from "react";

import { useSession } from "next-auth/react";


export default function AdminUsers() {

  const [users, setUsers] = useState([]);


    // Charger tous les utilisateurs
  const fetchUsers = async () => {
    const resUsers = await fetch("/api/adminUsers");
    if (resUsers.ok) {
      const data = await resUsers.json();
      setUsers(data.users || []);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const { data: session } = useSession();

  if (!session || session.user.role !== "admin") {
    return <p>Access denied!</p>
  }


  // Supprimer un utilisateur
  const handleDeleteUser = async (userId) => {
    if (!confirm("Supprimer cet utilisateur ?")) return;
    const res = await fetch(`/api/adminUsers/${userId}/delete`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: userId }),
    });
    if (res.ok) {
      fetchUsers();
    } else {
      const err = await res.json();
      alert("Erreur suppression: " + err.error);
    }
  };
  // Modifier le rôle d'un utilisateur
  const handleChangeRole = async (userId, newRole) => {
    const res = await fetch(`/api/adminUsers/${userId}/role`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole }),
    });

    if (res.ok) {
      fetchUsers();
    } else {
      const err = await res.json();
      alert("Erreur modification rôle: " + err.error);
    }
  };

  return (
    <div className="p-6 space-y-6 border rounded-lg">
      <h2 className="text-2xl font-bold">Gestion des utilisateurs</h2>

      {/* Liste des utilisateurs en cartes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((u) => (
          <div key={u._id} className="border rounded-lg p-4 shadow-md bg-white">
            <h3 className="text-lg font-semibold">{u.fullName}</h3>
            <p className="text-gray-600">{u.email}</p>
            <div className="mt-2">
              <label className="block text-sm font-medium">Rôle:</label>
              <select
                value={u.role}
                onChange={(e) => handleChangeRole(u._id, e.target.value)}
                className="border rounded p-1 w-full"
              >
                <option value="client">Client</option>
                <option value="worker">Worker</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button
              onClick={() => handleDeleteUser(u._id)}
              className="bg-red-600 text-white px-3 py-1 rounded mt-2 w-full"
            >
              🗑 Supprimer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}