import { createSlice } from "@reduxjs/toolkit";

export const roomSlice = createSlice({
    name: "room",
    initialState: {
        roomName: "",
        roomKey: ""
    },
    reducers: {
        modifyRoom: (state, action) => {
            const { roomName, roomKey } = action.payload;
            state.roomName = roomName;
            state.roomKey = roomKey;
        }
    }
})

export const { modifyRoom } = roomSlice.actions;

export default roomSlice.reducer