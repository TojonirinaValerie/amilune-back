import http from "http";
import { Server, Socket } from "socket.io";

const socketInit = (server: http.Server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      allowedHeaders: ["Content-Type", "Authorization"],
    },
  });

  io.on("connection", (socket: Socket) => {

  });

  return io;
};

export default socketInit;
