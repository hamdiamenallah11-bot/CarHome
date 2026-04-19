
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import CarForm from "./CarForm";
export default function TaskForm() {
  const { data: session } = useSession();
  const clientId = session?.user?.id;

  const [isSelectingCar, setIsSelectingCar] = useState(true);
  const [selectedCar, setSelectedCar] = useState("");
  const [cars, setCars] = useState([]);
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [whatToDo, setWhatToDo] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!clientId) return;

    const fetchCars = async () => {
      try {
        const res = await fetch(`/api/getCar?clientId=${clientId}`);
        if (!res.ok) throw new Error("Failed to fetch cars");
        const data = await res.json();
        setCars(data.cars);
      } catch (err) {
        setError("Failed to load cars.");
      }
    };

    fetchCars();
  }, [clientId]);

  const handleSelectMode = () => {
    setIsSelectingCar(true);
  };

  const handleAddMode = () => {
    setIsSelectingCar(false);
  };

  const handleCarAdded = (car) => {
    setCars((prev) => [...prev, car]);
    setSelectedCar(car._id);
    setIsSelectingCar(true);
  };

  const handleWhatToDoChange = (item) => {
    setWhatToDo((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!selectedCar || !description.trim() || !dueDate || !dueTime) {
      setError("Please fill out all fields.");
      return;
    }

    if (whatToDo.length === 0) {
      setError("Please select at least one task type.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/postTask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          carId: selectedCar,
          clientId,
          workerId: null,
          whatToDo: whatToDo[0],
          whenToDoTo: dueDate,
          whenToDoToTime: dueTime,
          description,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.message || "Unable to add task.");
      }

      setSelectedCar("");
      setDescription("");
      setDueDate("");
      setWhatToDo([]);
    } catch (err) {
      setError(err.message || "Failed to add task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Book Task</h1>
      <form className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <label className="text-2xl bg-blue-600 text-white px-3 py-2">About Car</label>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={`px-4 py-2 border rounded ${isSelectingCar ? "bg-black text-white" : "bg-white text-black"}`}
              onClick={handleSelectMode}
            >
              Select Car
            </button>
            <button
              type="button"
              className={`px-4 py-2 border rounded ${!isSelectingCar ? "bg-black text-white" : "bg-white text-black"}`}
              onClick={handleAddMode}
            >
              Add New Car
            </button>
          </div>

          {isSelectingCar ? (
            <div className="flex flex-col gap-2">
              <label className="font-medium selected:bg-blue-600 selected:text-white">Choose a car</label>
              <select
                value={selectedCar}
                onChange={(e) => setSelectedCar(e.target.value)}
                className="border rounded px-3 py-2"
              >
                <option value="">Select car</option>
                {cars.map((car) => (
                  <option key={car._id} value={car._id}>
                    {`${car.name} ${car.model} (${car.ownerName})`}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <label className="font-medium">Add a new car</label>
              <CarForm onCarAdded={handleCarAdded} clientId={clientId} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-2xl bg-blue-600 text-white px-3 py-2">About Task</label>
          <input
            type="text"
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <input type="time"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
            className="border rounded px-3 py-2"
          />
        </div>

        <div className="flex flex-col gap-3">
          <label className="bg-blue-600 text-white text-2xl px-3 py-2">What to do</label>
          {['maintenance', 'repair', 'inspection', 'other'].map((item) => (
            <label key={item} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={whatToDo.includes(item)}
                onChange={() => handleWhatToDoChange(item)}
                className="h-4 w-4"
              />
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </label>
          ))}
        </div>

        <div className="flex flex-row justify-center gap-3">
          <button type="submit" onClick={handleSubmit} disabled={loading} className="px-6 py-3 bg-blue-600 text-white rounded w-fit disabled:opacity-50">
            {loading ? "Booking..." : "Book Task"}
          </button>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </div>


      </form>
    </div>
  );
}
