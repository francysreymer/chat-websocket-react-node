import httpServer from "./websocket";

const port = 3000;

// Inicia o servidor HTTP (que agora está ouvindo tanto para requisições Express quanto para conexões Socket.IO)
httpServer.listen(port, () => {
  console.log(
    `Servidor Express/Socket.IO rodando na porta http://localhost:${port}`
  );
});
