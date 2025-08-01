import express, { Request, Response } from "express";

const app = express();

const rooms = [
  { id: 1, name: "Room A" },
  { id: 2, name: "Room B" },
];

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.get("/rooms", (req: Request, res: Response) => {
  res.status(200).json(rooms);
});

app.get("/rooms/:id", (req: Request, res: Response) => {
  const roomId = parseInt(req.params.id, 10);
  const room = rooms.find((r) => r.id === roomId);

  if (room) {
    res.status(200).json(room);
  } else {
    res.status(404).json({ error: "Room not found" });
  }
});

app.post("/rooms", (req: Request, res: Response) => {
  const newRoom = req.body;
  rooms.push(newRoom);
  res.status(201).json(newRoom);
});

app.put("/rooms/:id", (req: Request, res: Response) => {
  const roomId = parseInt(req.params.id, 10);
  const roomIndex = rooms.findIndex((r) => r.id === roomId);

  if (roomIndex !== -1) {
    const updatedRoom = { ...rooms[roomIndex], ...req.body };
    rooms[roomIndex] = updatedRoom;
    res.status(200).json(updatedRoom);
  } else {
    res.status(404).json({ error: "Room not found" });
  }
});

app.delete("/rooms/:id", (req: Request, res: Response) => {
  const roomId = parseInt(req.params.id, 10);
  const roomIndex = rooms.findIndex((r) => r.id === roomId);

  if (roomIndex !== -1) {
    rooms.splice(roomIndex, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ error: "Room not found" });
  }
});

export default app;
