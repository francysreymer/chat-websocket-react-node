# Exemplo de Servidor WebSocket para Chat

Aqui está um exemplo simples de servidor WebSocket em Node.js que você pode usar para testar o frontend:

## Instalação

```bash
# Na pasta do backend
npm init -y
npm install ws
npm install -D @types/ws @types/node typescript
```

## Código do Servidor (server.js)

```javascript
const WebSocket = require('ws');
const http = require('http');
const url = require('url');

// Criar servidor HTTP
const server = http.createServer();

// Criar servidor WebSocket
const wss = new WebSocket.Server({ 
  server,
  verifyClient: (info) => {
    // Verificar se tem roomId na query string
    const query = url.parse(info.req.url, true).query;
    return !!query.roomId;
  }
});

// Armazenar salas e usuários
const rooms = new Map();

// Função para broadcast para todos os clientes de uma sala
function broadcastToRoom(roomId, message, excludeWs = null) {
  const room = rooms.get(roomId);
  if (room) {
    room.clients.forEach(clientInfo => {
      if (clientInfo.ws !== excludeWs && clientInfo.ws.readyState === WebSocket.OPEN) {
        clientInfo.ws.send(JSON.stringify(message));
      }
    });
  }
}

// Função para enviar lista de usuários de uma sala
function sendRoomUsers(roomId) {
  const room = rooms.get(roomId);
  if (room) {
    const users = Array.from(room.clients.values()).map(client => client.user);
    broadcastToRoom(roomId, {
      type: 'room_users',
      data: users
    });
  }
}

wss.on('connection', (ws, req) => {
  console.log('Nova conexão WebSocket');
  
  // Extrair roomId da query string
  const query = url.parse(req.url, true).query;
  const roomId = query.roomId;
  
  let currentUser = null;
  let currentRoomId = null;

  // Configurar room se não existir
  if (!rooms.has(roomId)) {
    rooms.set(roomId, {
      id: roomId,
      clients: new Map(),
      messages: []
    });
  }

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());
      console.log('Mensagem recebida:', message);

      switch (message.type) {
        case 'join_room':
          currentUser = message.data.user;
          currentRoomId = message.data.roomId;
          
          // Adicionar cliente à sala
          const room = rooms.get(currentRoomId);
          room.clients.set(ws, { ws, user: currentUser });
          
          console.log(`${currentUser.username} entrou na sala ${currentRoomId}`);
          
          // Notificar outros usuários
          broadcastToRoom(currentRoomId, {
            type: 'user_joined',
            data: { 
              user: currentUser,
              users: Array.from(room.clients.values()).map(client => client.user)
            }
          }, ws);
          
          // Enviar lista de usuários para o novo cliente
          sendRoomUsers(currentRoomId);
          
          // Enviar mensagens anteriores da sala
          ws.send(JSON.stringify({
            type: 'room_messages',
            data: room.messages
          }));
          
          break;

        case 'send_message':
          if (currentUser && currentRoomId) {
            const messageData = {
              ...message.data,
              id: `msg_${Date.now()}_${Math.random()}`,
              timestamp: new Date().toISOString()
            };
            
            // Salvar mensagem na sala
            const room = rooms.get(currentRoomId);
            room.messages.push(messageData);
            
            // Broadcast para todos na sala
            broadcastToRoom(currentRoomId, {
              type: 'message',
              data: messageData
            });
            
            console.log(`Mensagem de ${currentUser.username}: ${messageData.text}`);
          }
          break;

        case 'leave_room':
          if (currentRoomId && currentUser) {
            const room = rooms.get(currentRoomId);
            room.clients.delete(ws);
            
            console.log(`${currentUser.username} saiu da sala ${currentRoomId}`);
            
            // Notificar outros usuários
            broadcastToRoom(currentRoomId, {
              type: 'user_left',
              data: { 
                user: currentUser,
                users: Array.from(room.clients.values()).map(client => client.user)
              }
            });
          }
          break;

        default:
          ws.send(JSON.stringify({
            type: 'error',
            data: { message: 'Tipo de mensagem não reconhecido' }
          }));
      }
    } catch (error) {
      console.error('Erro ao processar mensagem:', error);
      ws.send(JSON.stringify({
        type: 'error',
        data: { message: 'Erro ao processar mensagem' }
      }));
    }
  });

  ws.on('close', () => {
    console.log('Conexão WebSocket fechada');
    
    // Remover cliente da sala
    if (currentRoomId && currentUser) {
      const room = rooms.get(currentRoomId);
      if (room) {
        room.clients.delete(ws);
        
        // Notificar outros usuários
        broadcastToRoom(currentRoomId, {
          type: 'user_left',
          data: { 
            user: currentUser,
            users: Array.from(room.clients.values()).map(client => client.user)
          }
        });
        
        // Limpar sala se vazia
        if (room.clients.size === 0) {
          rooms.delete(currentRoomId);
          console.log(`Sala ${currentRoomId} removida (vazia)`);
        }
      }
    }
  });

  ws.on('error', (error) => {
    console.error('Erro WebSocket:', error);
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(\`Servidor WebSocket rodando na porta \${PORT}\`);
  console.log(\`ws://localhost:\${PORT}?roomId=<ROOM_ID>\`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('Fechando servidor...');
  wss.close(() => {
    server.close(() => {
      process.exit(0);
    });
  });
});
```

## Como usar:

1. **Backend**: Salve o código acima como `server.js` na pasta do backend e execute:
   ```bash
   node server.js
   ```

2. **Frontend**: O frontend já está configurado para conectar em `ws://localhost:3001`

3. **Teste**: 
   - Inicie o servidor backend
   - Execute o frontend (`yarn dev`)
   - Entre em uma sala de chat e teste o envio de mensagens
   - Abra várias abas para simular múltiplos usuários

## Protocolo de Mensagens:

### Cliente -> Servidor:
```json
// Entrar na sala
{
  "type": "join_room",
  "data": {
    "roomId": "room1",
    "user": { "id": "user123", "username": "João" }
  }
}

// Enviar mensagem
{
  "type": "send_message", 
  "data": {
    "text": "Olá pessoal!",
    "userId": "user123",
    "username": "João",
    "roomId": "room1"
  }
}

// Sair da sala
{
  "type": "leave_room",
  "data": {
    "roomId": "room1",
    "user": { "id": "user123", "username": "João" }
  }
}
```

### Servidor -> Cliente:
```json
// Nova mensagem
{
  "type": "message",
  "data": {
    "id": "msg_123",
    "text": "Olá pessoal!",
    "userId": "user123", 
    "username": "João",
    "roomId": "room1",
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}

// Usuário entrou
{
  "type": "user_joined",
  "data": {
    "user": { "id": "user123", "username": "João" },
    "users": [/* array de todos os usuários */]
  }
}

// Lista de usuários da sala
{
  "type": "room_users", 
  "data": [/* array de usuários */]
}
```
