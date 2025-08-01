import type { Room } from "../App";

interface ListRoomsProps {
  rooms: Room[];
  onEditRoom: (room: Room) => void;
  onDeleteRoom: (id: number) => void;
  onChatRoom: (room: Room) => void;
}

function ListRooms({
  rooms,
  onEditRoom,
  onDeleteRoom,
  onChatRoom,
}: ListRoomsProps) {
  const handleEditRoom = (room: Room) => {
    onEditRoom(room);
  };

  const handleDeleteRoom = (id: number) => {
    onDeleteRoom(id);
  };

  const handleChatRoom = (room: Room) => {
    onChatRoom(room);
  };

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Room Name</th>
            <th>Capacity</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room, index) => (
            <tr key={index}>
              <td>{room.name}</td>
              <td>{room.capacity}</td>
              <td>{room.available ? "Yes" : "No"}</td>
              <td>
                <button type="button" onClick={() => handleEditRoom(room)}>
                  Edit
                </button>
                <button type="button" onClick={() => handleDeleteRoom(room.id)}>
                  Delete
                </button>
                <button type="button" onClick={() => handleChatRoom(room)}>
                  Chat
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default ListRooms;
