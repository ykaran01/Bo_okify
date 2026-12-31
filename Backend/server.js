import 'dotenv/config'
if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET) < 32) {
    throw new Error('JWT_SECRET must be configured with at least 32 bytes of random data');
}
import App from './src/app.js'
import { connectDB } from './src/db/connectDb.js'
const PORT = Number(process.env.PORT) || 5000
connectDB()
App.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
}) 

