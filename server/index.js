import express, { urlencoded } from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import "dotenv/config";
import { dbConnection } from "./db/db.connection.js";
import { ApiError } from "./utils/ApiError.js";
import { route } from "./routes/user.router.js";
import { checkAuth } from "./middleware/checkAuth.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { verifyJwtToken } from "./utils/jwt_verify.js";
import { validateSocket } from "./middleware/validate_socket.js";
import { roomRouter } from "./routes/room.socket.router.js";

const app = express();

//middlewares:
app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(checkAuth);
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONT_END,
    credentials: true,
  }),
);

const PORT = process.env.PORT | 8001;

//Will come later

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.FRONT_END,
    credentials: true,
  },
});

io.use((socket, next) => {
  const token = socket.handshake.headers.cookie
    .split("; ")
    ?.find((c) => c.startsWith("accessToken="))
    ?.split("=")[1];
  console.log("token ", token);
  validateSocket(token, socket, () => {
    next();
  });
});

io.on("connection", (socket, next) => {
  console.log("Id ", socket.id);
  roomRouter(socket, next);
});

const db_uri = process.env.MONGODB_URI;
const db_name = process.env.DB_NAME;

dbConnection(db_uri, db_name).then(() => {
  try {
    console.log("DB connected Successfully!");
    server.listen(PORT, (req, res) => {
      console.log("Server is listening on port ", PORT);
    });
  } catch (error) {
    return new ApiError(400, error.message);
  }
});

app.use("/api", route);
