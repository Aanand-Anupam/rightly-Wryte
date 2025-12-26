import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

async function generateAccessAndRefreshToken(userId) {
    const user = await User.findById(userId);

    const refreshToken = await user.generateRefreshToken();
    const accessToken = await user.generateAccessToken();

    if (!refreshToken) {
        throw new ApiError(500, "Something went wrong while generating refreshToken");
    }
    if (!accessToken) {
        throw new ApiError(500, "Something went wrong while generating accessToken");

    }

    user.refreshToken = refreshToken;

    user.save({ validateBeforeSave: false });

    console.log("accessToken", accessToken);

    return { accessToken, refreshToken };
}

const option = {
    httpOnly: true,
    secure: true
}

export const userController = {
    userLogin: async function (req, res) {
        const { userName, password } = req.body;

        if (!userName || !password) return new ApiError(400, "Details are not arriving correctly");

        if ([userName, password].some((value) => value.trim() == "")) {
            return new ApiError(400, "All fields are compulsory!");
        }
        const user = await User.findOne({
            userName: userName
        });
        if (!user) {
            console.log("User not found");
            return res.status(400).json({
                success: false,
                message: "User not found"
            })
            // return new ApiError(404, "No user found with given userName");
        }

        const result = await user.isPasswordCorrect(password);

        if (!result) return new ApiError(404, "Incorrect Password!");

        const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);

        console.log("accessToken", accessToken);

        res.cookie('accessToken', accessToken, option)
            .status(201)
            .json({
                success: true,
                message: "User Logges in Successfully"
            })

    },
    userRegister: async function (req, res) {
        console.log(req);
        const { userName, email, password, role } = req.body;


        if (!userName || !email || !password || !role) {
            return res.statua(400).json({
                success: false,
                message: "All Fields are mandatory"
            })
        }

        if ([userName, email, password, role].some((value) => value.trim() == "")) {
            // throw new ApiError(400, "All fields are compulsory!");
            return res.status(400).json({
                success: false,
                message: "Field can't be blank"
            })
        }

        const existedUser = await User.findOne({ $or: [{ userName }, { email }] });

        if (existedUser) {
            return res.status(400).json({
                success: false,
                message: "User alredy exits with given userName or email. Try different combination"
            })
        }

        const user = await User.create({
            userName,
            email,
            password,
            role
        });

        if (!user) {
            // throw new ApiError(500, "Something went wrong while registering the user");
            return res.status(500).json({
                success: false,
                message: "Something went wrong on server side"
            })
        }

        const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);

        console.log("accessToken", accessToken);

        res.cookie('accessToken', accessToken, option)
            .status(201)
            .json({
                message: "User registered in Successfully",
                success: true
            })
    },

}