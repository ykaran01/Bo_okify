import { Worker, Queue } from 'bullmq'
import { categoryModule } from '../../modules/category.modules.js'
import { generateEmbdeddings } from '../HuggingFace/huugigface.js';
import Product from '../../modules/product.modules.js'
import { redisConnection } from '../../db/connectDb.js';

let count = 1;
const booksQueue = new Queue("RAG_WORKER_QUEUE", {
    connection: redisConnection
})


export const bookesQueueFun = async (data) => {
    console.log("hii")
    await booksQueue.add(`book_${count}`, data)
    count++
}

const worker = new Worker(
    "RAG_WORKER_QUEUE",
    async (job) => {
        const { data } = job;

        const bookinfo = await returndata(data);
        const cleandata = await cleardata(bookinfo);
       
        const embedding = await generateEmbdeddings(cleandata);
         
        
        await Product.findByIdAndUpdate(
            data._id,
            { embedding },
            { new: true }
        );

      
    },
    {
        connection: redisConnection
    }
);


const returndata = async (data) => {
    const category = await categoryModule.findById(data.category);

    return {
        bookName: data.name,
        author: data.author,
        category: category?.name ?? "Unknown",
        description: data.description,
        price: data.price
    };
};

const cleardata = async (data) => {
    let string = "";
    for (let key in data) {
        string += key + " " + data[key] + " "
    }
    return string
}




