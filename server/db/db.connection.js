import mongoose from "mongoose";
import { ApiError } from "../utils/ApiError.js";

export const dbConnection = async function (db_uri, db_name) {
    try {
        await mongoose.connect(`${db_uri}/${db_name}`);
    } catch (error) {
        console.log(error);
    }
} 