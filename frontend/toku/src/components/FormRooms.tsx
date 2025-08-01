import React, { useState, useEffect } from "react";
import type { Room } from "../App";

interface FormRoomsProps {
  onBack: () => void;
  editingRoom: Room | null;
  onAddRoom: (roomData: Omit<Room, "id">) => void;
  onUpdateRoom: (roomData: Omit<Room, "id">) => void;
  onDeleteRoom: (id: number) => void;
}

function FormRooms({
  onBack,
  editingRoom,
  onAddRoom,
  onUpdateRoom,
  onDeleteRoom,
}: FormRoomsProps) {
  const [roomName, setRoomName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [available, setAvailable] = useState("true");

  // Fill form with editing room data
  useEffect(() => {
    if (editingRoom) {
      setRoomName(editingRoom.name);
      setCapacity(editingRoom.capacity.toString());
      setAvailable(editingRoom.available.toString());
      return;
    }

    setRoomName("");
    setCapacity("");
    setAvailable("true");
  }, [editingRoom]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const roomData = {
      name: roomName,
      capacity: parseInt(capacity),
      available: available === "true",
    };

    if (editingRoom) {
      onUpdateRoom(roomData);
      return;
    }

    onAddRoom(roomData);
  };

  return (
    <>
      <button type="button" onClick={onBack}>
        ← Back to List
      </button>
      <h2>{editingRoom ? "Edit Room" : "Add New Room"}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Room Name:
          <input
            type="text"
            name="roomName"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            required
          />
        </label>
        <label>
          Capacity:
          <input
            type="number"
            name="capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
          />
        </label>
        <label>
          Available:
          <select
            name="available"
            value={available}
            onChange={(e) => setAvailable(e.target.value)}
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </label>
        <button type="submit">
          {editingRoom ? "Update Room" : "Add Room"}
        </button>
        {editingRoom && (
          <button
            type="button"
            onClick={() => onDeleteRoom(editingRoom.id)}
            style={{
              marginLeft: "10px",
              backgroundColor: "red",
              color: "white",
            }}
          >
            Delete Room
          </button>
        )}
      </form>
    </>
  );
}

export default FormRooms;
