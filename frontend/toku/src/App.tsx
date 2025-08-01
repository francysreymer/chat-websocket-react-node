import { useState } from "react";
import "./App.css";
import FormRooms from "./components/FormRooms";
import ListRooms from "./components/ListRooms";
import ButtonActionsForm from "./components/ButtonActionsForm";
import ChatRoom from "./components/ChatRoom";

export interface Room {
  id: number;
  name: string;
  capacity: number;
  available: boolean;
}

function App() {
  const [showForm, setShowForm] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [rooms, setRooms] = useState<Room[]>([
    { name: "Conference Room A", capacity: 10, available: true, id: 1 },
    { name: "Meeting Room B", capacity: 5, available: false, id: 2 },
  ]);

  const handleShowForm = () => {
    setEditingRoom(null); // Reset editing room for new room
    setShowForm(true);
    setShowChat(false);
  };

  const handleEditRoom = (room: Room) => {
    setEditingRoom(room);
    setShowForm(true);
    setShowChat(false);
  };

  const handleBackToList = () => {
    setShowForm(false);
    setEditingRoom(null);
    setShowChat(false);
  };

  const handleAddRoom = (roomData: Omit<Room, "id">) => {
    const newId = Math.max(...rooms.map((r) => r.id), 0) + 1;
    const newRoom: Room = { ...roomData, id: newId };
    setRooms([...rooms, newRoom]);
    setShowForm(false);
    setEditingRoom(null);
    setShowChat(false);
  };

  const handleUpdateRoom = (roomData: Omit<Room, "id">) => {
    if (editingRoom) {
      const updatedRooms = rooms.map((room) =>
        room.id === editingRoom.id ? { ...roomData, id: editingRoom.id } : room
      );
      setRooms(updatedRooms);
      setShowForm(false);
      setEditingRoom(null);
      setShowChat(false);
    }
  };

  const handleDeleteRoom = (id: number) => {
    setRooms(rooms.filter((room) => room.id !== id));
    if (editingRoom && editingRoom.id === id) {
      setEditingRoom(null);
      setShowForm(false);
      setShowChat(false);
    }
  };

  const handleChatRoom = (room: Room) => {
    // Placeholder for chat room functionality
    console.log(`Chatting in room: ${room.name}`);
    setShowChat(true);
    setShowForm(false);
    setEditingRoom(room);
  };

  return (
    <>
      {showChat ? (
        <ChatRoom
          onBack={handleBackToList}
          roomId={editingRoom?.id.toString()}
          roomName={editingRoom?.name}
        />
      ) : null}

      {showForm ? (
        <FormRooms
          onBack={handleBackToList}
          editingRoom={editingRoom}
          onAddRoom={handleAddRoom}
          onUpdateRoom={handleUpdateRoom}
          onDeleteRoom={handleDeleteRoom}
        />
      ) : null}

      {!showForm && !showChat ? (
        <>
          <ButtonActionsForm onAddClick={handleShowForm} />
          <ListRooms
            rooms={rooms}
            onEditRoom={handleEditRoom}
            onDeleteRoom={handleDeleteRoom}
            onChatRoom={handleChatRoom}
          />
        </>
      ) : null}
    </>
  );
}

export default App;
