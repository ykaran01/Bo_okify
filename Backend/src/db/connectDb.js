import mongoose from "mongoose";
import { Redis } from 'ioredis';
export const connectDB = async()=>{
    try{
        const connection  = await  mongoose.connect(`${process.env.MONGODB_URL}`)
        console.log('Database is connected')
    }catch(err){
        console.log('database is not connected');
        
    }
}

const redisConfig = {
    port: Number(process.env.REDIS_PORT) || 6379,
    host:  '127.0.0.1',
    maxRetriesPerRequest: null
};

export const redisConnection = new Redis(redisConfig);