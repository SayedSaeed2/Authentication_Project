// Authentication ===> eamil, password 
// vs 
// Authorization ==> roles

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db';
import authRouter from './routes/auth.route'

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000

const startServer = async () => {
    await connectDB

    // Middleware
    app.use(express.json());
    app.use('/api/auth', authRouter)

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`)
    })
}

startServer().catch((error) => {
    console.error('Failed to start server:', error)
})