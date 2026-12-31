import express from 'express' 
import cookieParser from 'cookie-parser';
import cors from 'cors'
const app = express()
 

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials:true,
}))
app.use(express.urlencoded({ extended: true }))  
app.use(cookieParser())
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));



import authRouter from './routers/auth.route.js';
import productRouter from './routers/product.router.js';
import cartRouter from './routers/cart.routes.js';
import orderRouter from './routers/order.route.js';
import reviewRouter from './routers/review.route.js';
import categoryRouter from './routers/Category.route.js'
import huggingFaceRouter from './routers/huggingface.js';


app.use('/api/auth', authRouter)
app.use('/api/products', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)
app.use('/api/review', reviewRouter)
app.use('/api/category',categoryRouter)
app.use('/api/ai',huggingFaceRouter)

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is running' });
});

export default app
