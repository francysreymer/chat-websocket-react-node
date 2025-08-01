import app from "./server";
import { createServer } from "http";
import { Server as SocketIOServer } from "socket.io";

// 1. Crie um servidor HTTP e anexe o aplicativo Express a ele
const httpServer = createServer(app);

// 2. Inicialize o Socket.IO e anexe-o ao servidor HTTP existente
const io = new SocketIOServer(httpServer, {
  cors: {
    // Para fins de desenvolvimento, permita todas as origens.
    // EM PRODUÇÃO, restrinja isso aos seus domínios frontend específicos!
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// --- Lógica do Socket.IO (Eventos) ---

// Ouve o evento 'connection' (quando um novo cliente WebSocket se conecta)
io.on("connection", (socket) => {
  console.log(`[Socket.IO] Novo cliente conectado: ${socket.id}`);

  // Ouve o evento 'joinRoom' para adicionar o socket a uma sala
  socket.on("joinRoom", (roomName: string) => {
    socket.join(roomName);
    console.log(`[Socket.IO] Cliente ${socket.id} entrou na sala: ${roomName}`);
  });

  // Ouve o evento 'roomMessage' para enviar mensagens a uma sala específica
  socket.on("roomMessage", (data: { roomName: string; message: string }) => {
    console.log(
      `[Socket.IO] Mensagem na sala "${data.roomName}" de ${socket.id}: "${data.message}"`
    );
    // Envia a mensagem para todos na sala, exceto o remetente
    socket.to(data.roomName).emit("roomMessage", {
      senderId: socket.id,
      message: data.message,
      room: data.roomName,
      timestamp: new Date().toLocaleTimeString(),
    });
  });

  // Ouve o evento 'disconnect' (quando um cliente WebSocket se desconecta)
  socket.on("disconnect", () => {
    console.log(`[Socket.IO] Cliente desconectado: ${socket.id}`);
  });
});

export default httpServer;
