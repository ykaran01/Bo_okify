import mongoose from "mongoose";
import { Redis } from 'ioredis';
export const connectDB = async()=>{
    try{
         await  mongoose.connect(`${process.env.MONGODB_URL}`)
        console.log('Database is connected')
    }catch(err){
        console.log('database is not connected');
        
    }
}

const redisConfig = {
    host:  "localhost",
    port: 6793,
    maxRetriesPerRequest: null
};

export const redisConnection = new Redis({ port: 6379, host: "127.0.0.1",maxRetriesPerRequest: null });
