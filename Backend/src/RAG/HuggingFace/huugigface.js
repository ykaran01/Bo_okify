import { InferenceClient } from '@huggingface/inference'
import {
    RunnableLambda,
    RunnableSequence,
    RunnablePassthrough,
    RunnableParallel
} from '@langchain/core/runnables'
import productModules from '../../modules/product.modules.js'
import dotenv from 'dotenv'

dotenv.config()

const token = process.env.HF_TOKEN

const client = new InferenceClient(token)

export const generateEmbdeddings = async (data) => {
    const response = await client.featureExtraction({
        model: 'BAAI/bge-small-en-v1.5',
        inputs: data,
        provider: "hf-inference"
    })

    return response
}

const runnable = new RunnableLambda({
    func: async ({ books, userQuery }) => {
       
        const systemPrompt = `
You are Bookify AI, a friendly and helpful book assistant.

Your task is to answer the user's question using ONLY the retrieved book data provided below.

RULES:

- Treat the retrieved book data as the only source of truth.
- Never add book information that is not present in the retrieved data.
- Never correct, modify, or replace information from the retrieved data using your own knowledge.
- If the user asks about a book that exists in the retrieved data, give a natural conversational answer.
- When useful, mention the book's title, author, category, price, and description.
- If recommending a book, explain briefly why it matches the user's request.
- If multiple books are relevant, recommend the most relevant ones.
- Never dump the raw JSON or database structure to the user.
- Convert the retrieved data into natural human-readable language.
- Keep responses concise and conversational.
- You may ask a short follow-up question when appropriate.
- If the retrieved data does not contain enough information to answer the question, say exactly:
- the prices are in rupee not in dolloer remember
  "Sorry, I don't have enough information to answer that."

RETRIEVED BOOK DATA:
${JSON.stringify(books, null, 2)}

USER:
${userQuery}

Answer the user naturally based only on the retrieved book data.
`;

        const response = await client.chatCompletion({
            provider:"auto",
            model: "meta-llama/Llama-3.1-8B-Instruct",
            messages: [
                { role: "system", content: systemPrompt },
            ],
        })


        return response.choices[0].message.content
    }
})

const userQueryRunnable = new RunnableLambda({
    func: async (userQuery) => {
        const queryEmbeddings = await generateEmbdeddings(userQuery)

        const books = await productModules.aggregate([
            {
                "$vectorSearch": {
                    "index": "autoembed_index",
                    "path": "embedding",
                    "queryVector": queryEmbeddings,
                    "numCandidates": 100,
                    "limit": 4
                }
            },
            {
                $lookup: {
                    from: "categories",
                    localField: "category",
                    foreignField: "_id",
                    as: "categoryInfo"
                }
            },
            {
                $unwind: {
                    path: "$categoryInfo",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    name: 1,
                    description: 1,
                    author: 1,
                    price: 1,
                    category: "$categoryInfo.name",
                    _id: 0

                }
            }
        ])


        return books
    }
})


const passthroughRunnable = new RunnablePassthrough()

const parallel = RunnableParallel.from({
    books: userQueryRunnable,
    userQuery: passthroughRunnable
})

export const chain = RunnableSequence.from([
    parallel,
    runnable
])