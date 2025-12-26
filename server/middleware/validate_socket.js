import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { verifyJwtToken } from "../utils/jwt_verify.js"

export const validateSocket = async (token, socket, done) => {
    const result = verifyJwtToken(token, process.env.access_token_key);
    if (!result) {
        throw new ApiError(400, "Unauthorized access");
    }
    const _id = result._id;
    const user = await User.findById(_id);

    if (!user) {
        console.log("No user found with the given id");
        return socket.emit('error', { userAuth: false, message: "User is not authenticated" });

    }
    socket.data.user = user;

    // console.log("user", socket.data);
    done();
}