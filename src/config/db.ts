import mongoose from 'mongoose'
import dotenv from 'dotenv'


dotenv.config()
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || '');
        console.log("MongoDB was connected");
        
    } catch (error) {
        console.error("MongoDB conecction error", error);
        process.exit(1);
    }
}

export default connectDB();