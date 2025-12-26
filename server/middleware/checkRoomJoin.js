import { Room } from "../models/room.model.js";

export const checkRoomJoin = async function (socket, roomName, roomKey, done) {
    // const roomName = req.cookies?.roomName;
    // const roomKey = req.cookies?.roomKey;

    if (!roomName || !roomKey) {
        console.log("No cookies found for roomJoin");
        // return res.json({
        //     success: false,
        //     message: "Fill room join form"
        // })
        return socket.emit('error', { success: false, message: "Fill room join form" });
    }
    const room = await Room.findOne({ roomName: roomName });
    if (!room) {
        console.log("No room found with given roomName");
        // return res.json({
        //     success: false,
        //     message: "No room found with given roomName"
        // })
        return socket.emit('error', { success: false, message: "No room found with given roomName" });

    }
    const result = await room.isKeyCorrect(roomKey);

    if (!result) {
        console.log("Incorrect Key.");
        // return res.status(400).json({
        //     success: false,
        //     message: "Wrong room key"
        // })
        return socket.emit('error', { success: false, message: "Wrong room key" });
    }

    socket.data.roomName = roomName;
    socket.data.roomId = room._id;

    console.log("socket in checkRoomJoin: ", socket.data);

    console.log("Passing control to joinRoom");
    done();
}