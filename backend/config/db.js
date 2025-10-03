import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://abhisheksingh9508539045_db_user:HtxiRZofvh783qFW@cluster0.7dricgt.mongodb.net/food-del').then(() => {
        console.log("MongoDB connected");
    }).catch((err) => {
        console.log("MongoDB connection error: ", err);
    });
}