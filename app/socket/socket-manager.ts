import { Server } from "socket.io";

class SocketManager {
  public static SOCKET = {
  };

  private static socket: Server;

  static setSocket(sokcetInstance: Server) {
    this.socket = sokcetInstance;
  }

  static getSocket() {
    return this.socket;
  }
}

export default SocketManager;
