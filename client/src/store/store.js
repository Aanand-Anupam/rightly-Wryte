import { configureStore } from "@reduxjs/toolkit";
import roomReducer from "./room-slice.js"

export default configureStore({
    reducer: {
        room: roomReducer
    }
})