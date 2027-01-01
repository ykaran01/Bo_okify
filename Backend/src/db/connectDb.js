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


export const redisConnection = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: null,
    enableReadyCheck: true,
    retryStrategy(times) {
        return Math.min(times * 500, 5000);
    }
});
