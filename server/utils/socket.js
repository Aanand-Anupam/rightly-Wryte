import { Server } from "socket.io"
import { ApiError } from "./ApiError";

let io;

export const createSocketConnection = function (server) {
    io = new Server(server);
    return io;
}

export const getIO = function () {
    if (!io) {
        throw new ApiError(500, "No IO instance found");
    }
    return io;
}