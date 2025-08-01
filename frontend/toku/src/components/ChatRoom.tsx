import { useState, useEffect, useRef } from "react";
import { useWebSocket, Message } from "../hooks/useWebSocket";

interface ChatRoomProps {
  onBack: () => void;
  roomId?: string;
  roomName?: string;
}

function ChatRoom({
  onBack,
  roomId = "room1",
  roomName = "Chat Room",
}: ChatRoomProps) {
  const [messageText, setMessageText] = useState("");
  const {
    isConnected,
    messages,
    users,
    currentUser,
    error,
    sendMessage,
    leaveRoom,
  } = useWebSocket(roomId);

  const handleSendMessage = () => {
    sendMessage(messageText);
    setMessageText("");
  };

  const handleBack = () => {
    leaveRoom();
    onBack();
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "1rem",
          borderBottom: "1px solid #ccc",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#000",
        }}
      >
        <button
          type="button"
          onClick={handleBack}
          style={{ marginRight: "1rem" }}
        >
          ← Back to List
        </button>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <h2 style={{ margin: "0", fontSize: "1.2rem" }}>{roomName}</h2>
          <div
            style={{
              fontSize: "0.8rem",
              color: isConnected ? "#28a745" : "#dc3545",
            }}
          >
            {isConnected
              ? `Conectado • ${users.length} usuário(s) online`
              : "Desconectado"}
          </div>
        </div>
        <div style={{ minWidth: "100px" }}></div>
      </div>

      {/* Users list */}
      {users.length > 0 && (
        <div
          style={{
            padding: "0.5rem 1rem",
            borderBottom: "1px solid #eee",
            backgroundColor: "#fafafa",
            fontSize: "0.9rem",
          }}
        >
          <strong>Usuários online:</strong>{" "}
          {users.map((user) => user.username).join(", ")}
        </div>
      )}

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "1rem",
          backgroundColor: "#fff",
        }}
      >
        {messages.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              color: "#666",
              marginTop: "2rem",
              fontStyle: "italic",
            }}
          >
            Nenhuma mensagem ainda. Seja o primeiro a enviar uma mensagem!
          </div>
        ) : (
          messages.map((message: Message) => (
            <div
              key={message.id}
              style={{
                marginBottom: "1rem",
                padding: "0.75rem",
                borderRadius: "8px",
                backgroundColor:
                  message.userId === currentUser?.id ? "#e3f2fd" : "#f5f5f5",
                alignSelf:
                  message.userId === currentUser?.id
                    ? "flex-end"
                    : "flex-start",
                maxWidth: "70%",
                marginLeft: message.userId === currentUser?.id ? "auto" : "0",
                marginRight: message.userId === currentUser?.id ? "0" : "auto",
              }}
            >
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "#666",
                  marginBottom: "0.25rem",
                  fontWeight: "bold",
                }}
              >
                {message.username} • {message.timestamp}
              </div>
              <div style={{ wordWrap: "break-word", color: "blue" }}>
                {message.text}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message input */}
      <div
        style={{
          padding: "1rem",
          borderTop: "1px solid #ccc",
          backgroundColor: "#f9f9f9",
        }}
      >
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <textarea
            placeholder="Digite sua mensagem aqui..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            disabled={!isConnected}
            style={{
              flex: 1,
              minHeight: "60px",
              padding: "0.75rem",
              border: "1px solid #ccc",
              borderRadius: "4px",
              resize: "vertical",
              fontFamily: "inherit",
            }}
          />
          <button
            type="button"
            onClick={handleSendMessage}
            disabled={!isConnected || !messageText.trim()}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor:
                isConnected && messageText.trim() ? "#007bff" : "#ccc",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor:
                isConnected && messageText.trim() ? "pointer" : "not-allowed",
              fontWeight: "bold",
            }}
          >
            Enviar
          </button>
        </div>
        {!isConnected && (
          <div
            style={{
              marginTop: "0.5rem",
              fontSize: "0.8rem",
              color: "#dc3545",
              textAlign: "center",
            }}
          >
            Tentando reconectar...
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatRoom;
