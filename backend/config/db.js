import mongoose from "mongoose";

export const connectDB = async () => {

    await mongoose.connect('mongodb+srv://deepsakshi07_db_user:r3dQcS4Xi8aZO5A9@cluster0.qnb7nlj.mongodb.net/food-delivery').then(() => console.log("DB Connected"));

}