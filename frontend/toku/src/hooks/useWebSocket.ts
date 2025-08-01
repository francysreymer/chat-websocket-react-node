import { useEffect, useRef, useState, useCallback } from "react";
import { io, Socket } from "socket.io-client";

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  userId: string;
  username: string;
  roomId: string;
}

export interface User {
  id: string;
  username: string;
}

const SOCKET_URL = "http://localhost:3000"; // URL do seu backend Socket.IO

export const useWebSocket = (roomId?: string) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Função para conectar ao Socket.IO
  const connect = useCallback(() => {
    if (!roomId) return;

    try {
      const socketInstance = io(SOCKET_URL, {
        transports: ["websocket", "polling"],
      });

      socketInstance.on("connect", () => {
        console.log("Conectado ao Socket.IO");
        setIsConnected(true);
        setError(null);

        // Definir usuário
        const user: User = {
          id: `user_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
          username: `Usuario_${Math.floor(Math.random() * 1000)}`,
        };
        setCurrentUser(user);

        // Entrar na sala
        socketInstance.emit("joinRoom", roomId);
      });

      socketInstance.on("roomMessage", (data: any) => {
        const message: Message = {
          id: `msg_${Date.now()}_${Math.random()}`,
          text: data.message,
          timestamp: data.timestamp,
          userId: data.senderId,
          username: data.senderId, // Pode ser melhorado com nome real
          roomId: roomId,
        };
        setMessages((prev: Message[]) => [...prev, message]);
      });

      socketInstance.on("disconnect", () => {
        console.log("Socket.IO desconectado");
        setIsConnected(false);
      });

      socketInstance.on("connect_error", (error: any) => {
        console.error("Erro de conexão Socket.IO:", error);
        setError("Erro de conexão com o servidor");
      });

      setSocket(socketInstance);
    } catch (err) {
      console.error("Erro ao criar conexão Socket.IO:", err);
      setError("Não foi possível conectar ao servidor");
    }
  }, [roomId]);

  // Conectar quando o roomId mudar
  useEffect(() => {
    if (roomId) {
      connect();
    }

    // Cleanup
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [roomId, connect]);

  // Função para enviar mensagem
  const sendMessage = useCallback(
    (text: string) => {
      if (socket && isConnected && currentUser && text.trim() && roomId) {
        socket.emit("roomMessage", {
          roomName: roomId,
          message: text.trim(),
        });
      }
    },
    [socket, isConnected, currentUser, roomId]
  );

  // Função para sair da sala
  const leaveRoom = useCallback(() => {
    if (socket) {
      socket.disconnect();
    }
  }, [socket]);

  return {
    socket,
    isConnected,
    messages,
    users,
    currentUser,
    error,
    sendMessage,
    leaveRoom,
  };
};
