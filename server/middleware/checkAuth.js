import { verifyJwtToken } from "../utils/jwt_verify.js";
import { User } from "../models/user.model.js"

export const checkAuth = async function (req, res, next) {

    const accessToken = req.cookies?.accessToken;
    if (!accessToken) {
        console.log("No access Token Found");
        return next();
    }
    const { _id } = verifyJwtToken(accessToken, process.env.access_token_key);

    if (!_id) {
        console.log("Invalid / Expired access Token");
        return next();
    }

    const user = await User.findById(_id);

    if (!user) {
        console.log("No user found with the given id");
        return next();
    }
    req.user = user;
    next();
}

