import dotenv from "dotenv";
dotenv.config();
import app from "@/app";
import { bold, green, cyan, magenta, gray } from "colorette";
import { databaseConnection } from "./db-config";
import SocketManager from "./socket/socket-manager";
import http from "http";
import socketInit from "./socket/socket";
import { syncDatabase } from "./models";

const start = async () => {
  console.log("start");
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 8080;
  const HOST = "0.0.0.0"; // écoute toutes les interfaces réseau

  await databaseConnection();

  await syncDatabase();

  // Creation serveur
  const httpServer = http.createServer(app);

  // creation serveur socket
  const socketIo = socketInit(httpServer);
  SocketManager.setSocket(socketIo);

  httpServer.listen(PORT, HOST, () => {
    console.log(bold(green("\n🚀✨ Your API is live! ✨🚀")));
    console.log(cyan(`📡 Listening on: http://localhost:${process.env.PORT}`));
    console.log(
      cyan(`📡 Swagger on: http://localhost:${process.env.PORT}/api-docs`),
    );
    console.log(
      magenta(`📦  ${process.env.PROJECT_NAME} backend is ready to serve!`),
    );
    console.log(gray("-------------------------------------------\n"));
  });
};

start();
