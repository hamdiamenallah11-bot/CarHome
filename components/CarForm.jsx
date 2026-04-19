import { useState } from "react";

export default function CarForm({ onCarAdded, clientId }) {
  const [ownerName, setOwnerName] = useState("");
  const [carName, setCarName] = useState("");
  const [carModel, setCarModel] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!ownerName.trim() || !carName.trim() || !carModel.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    if (!clientId) {
      setError("Client not signed in.");
      return;
    }

    const newCar = `${carName} ${carModel} (${ownerName})`;
    setLoading(true);

    try {
      const res = await fetch("/api/postCar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ownerName, carName, carModel, clientId }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.message || "Unable to add car.");
      }

      const data = await res.json();
      onCarAdded(data.car);
      setOwnerName("");
      setCarName("");
      setCarModel("");
    } catch (err) {
      setError(err.message || "Failed to add car.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="Car Owner Name"
        value={ownerName}
        onChange={(e) => setOwnerName(e.target.value)}
        className="border rounded px-3 py-2"
      />
      <input
        type="text"
        placeholder="Car Name"
        value={carName}
        onChange={(e) => setCarName(e.target.value)}
        className="border rounded px-3 py-2"
      />
      <input
        type="text"
        placeholder="Car Model"
        value={carModel}
        onChange={(e) => setCarModel(e.target.value)}
        className="border rounded px-3 py-2"
      />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add Car"}
      </button>
    </div>
  );
}