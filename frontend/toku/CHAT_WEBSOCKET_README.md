# Chat em Tempo Real com WebSocket

Este projeto implementa um sistema de chat em tempo real usando **WebSocket API nativa** do navegador (não Socket.io), conectando com um servidor WebSocket no backend.

## 🚀 Funcionalidades

- ✅ **Chat em tempo real** usando WebSocket nativo
- ✅ **Múltiplas salas de chat** 
- ✅ **Lista de usuários online** por sala
- ✅ **Reconexão automática** em caso de queda de conexão
- ✅ **Interface responsiva** com scroll automático
- ✅ **Status de conexão** em tempo real
- ✅ **Mensagens com timestamp** e identificação do usuário

## 🛠️ Tecnologias

### Frontend
- **React 19** com TypeScript
- **WebSocket API nativa** (sem bibliotecas externas)
- **Custom Hook** (`useWebSocket`) para gerenciar conexões
- **Vite** como bundler

### Backend (exemplo incluído)
- **Node.js** com WebSocket nativo (`ws` library)
- **Salas de chat** com gerenciamento de estado
- **Broadcast de mensagens** em tempo real

## 📦 Como usar

### 1. Frontend
```bash
# Instalar dependências
yarn install

# Executar em modo desenvolvimento
yarn dev
```

### 2. Backend WebSocket (opcional - para testar)
Consulte o arquivo `WEBSOCKET_SERVER_EXAMPLE.md` para um exemplo completo de servidor WebSocket.

```bash
# Na pasta do backend
npm init -y
npm install ws
node server.js
```

## 🔌 Configuração da Conexão

A conexão WebSocket está configurada para:
- **URL**: `ws://localhost:3001`
- **Protocolo**: WebSocket nativo
- **Query params**: `roomId` para identificar a sala

Para alterar a URL do servidor, edite o arquivo:
```typescript
// src/hooks/useWebSocket.ts
const WS_URL = 'ws://localhost:3001'; // Altere aqui
```

## 📱 Como usar o Chat

1. **Entre em uma sala**: Clique no botão "Chat" de qualquer sala na lista
2. **Digite uma mensagem**: Use o campo de texto na parte inferior
3. **Envie mensagens**: Clique em "Enviar" ou pressione Enter
4. **Veja usuários online**: Lista aparece no topo da sala
5. **Status de conexão**: Indicador visual mostra se está conectado

### Atalhos de teclado
- **Enter**: Enviar mensagem
- **Shift + Enter**: Nova linha na mensagem

## 🔧 Arquitetura

### Hook personalizado: `useWebSocket`
```typescript
const {
  isConnected,      // Status da conexão
  messages,         // Lista de mensagens da sala
  users,            // Usuários online na sala  
  currentUser,      // Dados do usuário atual
  error,            // Erros de conexão
  sendMessage,      // Função para enviar mensagem
  leaveRoom,        // Função para sair da sala
  reconnect         // Função para reconectar manualmente
} = useWebSocket(roomId);
```

### Protocolo de Mensagens

#### Cliente → Servidor
```json
// Entrar na sala
{
  "type": "join_room",
  "data": {
    "roomId": "room1", 
    "user": {"id": "user123", "username": "João"}
  }
}

// Enviar mensagem
{
  "type": "send_message",
  "data": {
    "text": "Olá!",
    "userId": "user123",
    "username": "João", 
    "roomId": "room1"
  }
}
```

#### Servidor → Cliente
```json
// Nova mensagem recebida
{
  "type": "message",
  "data": {
    "id": "msg_123",
    "text": "Olá!",
    "userId": "user123",
    "username": "João",
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}

// Usuário entrou na sala
{
  "type": "user_joined", 
  "data": {
    "user": {"id": "user456", "username": "Maria"},
    "users": [/* todos os usuários online */]
  }
}
```

## 🎯 Vantagens do WebSocket nativo

✅ **Mais leve**: Sem dependências externas  
✅ **Melhor performance**: Menos overhead  
✅ **Controle total**: Protocolo personalizado  
✅ **Padrão web**: Suportado nativamente pelos navegadores  
✅ **Simplicidade**: Menos complexidade de configuração  

## 🐛 Debugging

### Logs do WebSocket
O hook `useWebSocket` inclui logs no console para debugging:
- Conexão/desconexão
- Mensagens recebidas/enviadas  
- Tentativas de reconexão
- Erros de protocolo

### DevTools
Use as **DevTools do navegador** → **Network** → **WS** para monitorar mensagens WebSocket em tempo real.

## 🔄 Reconexão Automática

O sistema implementa reconexão automática com:
- **Backoff exponencial**: Intervalo aumenta a cada tentativa
- **Máximo 5 tentativas** por desconexão
- **Indicador visual** de status de reconexão
- **Botão manual** para forçar reconexão

## 🚀 Próximos passos

- [ ] Sistema de autenticação de usuários
- [ ] Histórico de mensagens persistente  
- [ ] Notificações push
- [ ] Compartilhamento de arquivos
- [ ] Salas privadas
- [ ] Moderação de chat
- [ ] Emojis e reações
