import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://rashi1704baranwal:quizapplication123@cluster0.xzr7zch.mongodb.net/?appName=Cluster0')
    .then(()=>{
        console.log('DB Connected');
    })
}