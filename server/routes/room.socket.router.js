import { checkRoomJoin } from "../middleware/checkRoomJoin.js";
import { roomController } from "../controllers/room.controller.js"

export const roomRouter = function (socket) {
    socket.on('room-join', () => {
        // console.log("Room: ", roomName, " ", roomKey);
        const roomName = socket.handshake.headers.cookie.split('; ')?.find(c => c.startsWith('roomName='))?.split('=')[1];
        const roomKey = socket.handshake.headers.cookie.split('; ')?.find(c => c.startsWith('roomKey='))?.split('=')[1];

        checkRoomJoin(socket, roomName, roomKey, () => {
            roomController.joinRoom(socket);
        });

    })
    
}