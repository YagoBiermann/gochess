import { WebSocketServer } from "ws";

const PORT = Number(process.env.PORT ?? 3001);

const wss = new WebSocketServer({ port: PORT, path: "/ws" });

wss.on("connection", (socket) => {
  console.log("cliente conectado");

  socket.on("message", (data) => {
    console.log("recebido:", data.toString());
    socket.send(JSON.stringify({ type: "echo", payload: data.toString() }));
  });

  socket.on("close", () => console.log("cliente desconectado"));
});

console.log(`WebSocket ouvindo em ws://localhost:${PORT}/ws`);
