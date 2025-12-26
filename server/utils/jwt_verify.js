import jwt from "jsonwebtoken"

export const verifyJwtToken = function (token, secret_key) {
    if (!token || !secret_key) {
        console.log("Both Token and secret key required for verification");
        return false;
    }
    return jwt.verify(token, secret_key);

}