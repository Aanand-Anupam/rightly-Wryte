import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt"
const chatSchema = new Schema({
    creator: {
        type: String,
        required: true
    },
    content: {
        type: String
    },
}, { timestamps: true })

const roomSchema = new mongoose.Schema({
    roomName: {
        type: String,
        required: true,
        unique: true
    },

    admin: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
    joinedUsers: [{
        type: Schema.Types.ObjectId,
        ref: 'User',
    }],
    roomKey: {
        type: String,
        required: true
    },
    chatHistory: [chatSchema],
}, { timestamps: true })

roomSchema.pre('save', async function (next) {
    if (!this.isModified('roomKey')) return;
    const hashedroomKey = await bcrypt.hash(this.roomKey, 10);
    this.roomKey = hashedroomKey;
})

roomSchema.methods.isKeyCorrect = async function (roomKey) {
    return await bcrypt.compare(roomKey, this.roomKey);
}

roomSchema.index(
    { createdAt: 1 },
    { expireAfterSeconds: 7200 }
)

export const Room = mongoose.model('Room', roomSchema);