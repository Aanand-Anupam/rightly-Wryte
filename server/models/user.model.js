import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config"
import { ApiError } from "../utils/ApiError.js";

const userSchema = new Schema({
    userName: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    history: {
        type: Schema.Types.ObjectId,
        ref: "Room"
    },
    refreshToken: {
        type: String
    },
    role: {
        type: String,
        enum: ['guest', 'user', 'admin'],
        default: 'guest',
        required: true
    }
}, {
    timestamps: true
})

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.refresh_token_key,
        {
            expiresIn: '30d'
        }
    )
}

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.access_token_key,
        {
            expiresIn: '1d'
        }
    )
}

userSchema.methods.isPasswordCorrect = async function (password) {
    if (!password) return new ApiError(400, "Password cannot be empty");
    return await bcrypt.compare(password, this.password);
}

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return;

    const hashedPassword = await bcrypt.hash(this.password, 10);
    this.password = hashedPassword;
})

export const User = mongoose.model('User', userSchema);
