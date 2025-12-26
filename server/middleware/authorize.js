
export const authorizeUser = async function (req, res, next) {
    const user = req.user;
    // console.log("user", user);
    if (!user) {
        console.log("User not authorized! ");
        return res
            .json({
                authorized: false,
                message: "Not Authenticated"
            })
    }
    next();
}