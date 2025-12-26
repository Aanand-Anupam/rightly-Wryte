import { Room } from "../models/room.model.js"
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { Server } from "socket.io";

export const roomController = {
    handleJoinForm: async function (req, res) {
        const { roomName, roomKey } = req.body;

        if (!roomName || !roomKey) return res.status(400).json({ success: false, authorized: true, message: "Both roomName and roomKey is required" });

        if ([roomName, roomKey].some((value) => value.trim() == "")) return res.status(400).json({ success: false, authorized: true, message: " roomName and roomKey is cannot be void" });

        const room = await Room.findOne({ roomName: roomName });
        if (!room) {
            return res.status(400).json({
                success: false, authorized: true,
                message: "No room found with roomName"
            })
        }
        const result = await room.isKeyCorrect(roomKey);

        if (!result) {
            return res.status(400).json({
                success: false, authorized: true,
                message: "roomKey is wrong"
            })
        }
        res.cookie('roomName', roomName);
        res.cookie('roomKey', roomKey);

        console.log("Room session activated successfully!");

        return res.status(201).json({ success: true, authorized: true, message: "Room session activated successfully!" });

    },
    joinRoom: async function (socket) {
        const io = socket.server;
        // const { roomName, user, roomId, server } = req;
        const { roomName, roomId, user } = socket.data;
        // console.log("userName: ", socket.data);

        if (!roomName) {
            console.log("No roomName found in req object inside joinRoom");
            // return res.json({
            //     roomCredentials: false,
            //     message: "No roomName found in req object inside joinRoom"
            // })
            return socket.emit('error', { success: false, authorized: true, message: "No roomName found in req object inside joinRoom" });

        }
        const room = await Room.findById(roomId);
        if (!room) {
            throw new ApiError(500, "No room found with passed roomId in joinRoom");
        }

        const chatHistory = room.chatHistory;
        console.log(chatHistory);

        socket.join(roomName);

        socket.emit('joined-room', {
            success: true, authorized: true,
            data: "User joined room",
            roomName: roomName,
            user: user,
            chatHistory: chatHistory
        });

        console.log(user.userName, " user joinded room successfully");

        io.to(roomName).emit('user-joined-msg', {
            success: true, authorized: true,
            message: `${user.userName} joined the Room at ${Date.now()}`
        });

        room.joinedUsers.push(user._id);
        await room.save({ validateBeforeSave: false });

        socket.on('chat-msg', async (content) => {
            const arr = content?.split('?');
            const creatorName = arr[0];
            const creatorId = arr[1];
            const msg = arr[2];

            room.chatHistory.push({
                creator: creatorName,
                content: msg
            });
            await room.save({ validateBeforeSave: false });

            io.to(roomName).emit("chat-msg", content);

        })
        socket.on('disconnect', async () => {
            room.joinedUsers;
        })
        socket.on('leave-room', async function () {
            //Handle this function to make that client leave / disconnect the room and pass a response roomLeft: true flag ;
        })

    },
    createRoom: async function (req, res) {
        // To create Room and set cookies using http protocol;
        const { roomName, roomKey } = req.body;
        const user = req.user;

        if (!user) return res.status(400).json({ success: false, authorized: true, message: "User not arrived at createRoom" });

        if (!roomName || !roomKey) return res.status(400).json({ success: false, authorized: true, message: "Both roomKey and roomName are required" });
        if ([roomName, roomKey].some((value) => value.trim() == "")) return res.status(400).json({ success: false, authorized: true, message: "roomName and roomKey cannot be empty" });


        const room = await Room.create({
            roomName,
            roomKey,
            admin: user._id,
        });
        if (!room) {
            return res.status(400).json({ success: false, authorized: true, message: "something went wrong while creating room" });
        }

        room.joinedUsers.push(user._id);
        await room.save({ validateBeforeSave: false });

        //Handle these cookie things and also make sure they fall inline with client side.

        res.cookie('roomName', roomName)
        res.cookie('roomKey', roomKey);

        console.log("Room created successfully");

        // socket.emit('room-created', { success: true, message: "Room has been created successfully!", data: { roomName, roomKey } });
        return res.status(200).json({ success: true, authorized: true, message: "Room has been created successfully!" });

    },
    cntActiveSockets: async function (socket) {
        const io = socket.server;
        return io.engine.clientsCounts;
    }
}