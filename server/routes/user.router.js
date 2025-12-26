import { Router } from "express"
import { userController } from "../controllers/user.controller.js";
import { authorizeUser } from "../middleware/authorize.js";
import { roomController } from "../controllers/room.controller.js";
import { checkRoomJoin } from "../middleware/checkRoomJoin.js";
import { checkAuth } from "../middleware/checkAuth.js";

export const route = Router();

route.post('/login', userController.userLogin);
route.post('/register', userController.userRegister);
route.get('/authStatus', authorizeUser, (req, res) => { res.status(200).json({ authorized: true }) });

// route.post('/joinRoom', checkAuth, authorizeUser, checkRoomJoin, roomController.joinRoom);
// route.post('/handleJoinForm', checkAuth, authorizeUser, roomController.handleJoinForm, checkRoomJoin, roomController.joinRoom); // Redundency of DB calls
// route.post('/createRoom', checkAuth, authorizeUser, roomController.createRoom);

route.post('/createRoom', checkAuth, authorizeUser, roomController.createRoom);
route.post('/roomJoinForm', checkAuth, authorizeUser, roomController.handleJoinForm);