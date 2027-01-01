
import { ChatGroq } from '@langchain/groq'
import { SystemMessage, HumanMessage } from '@langchain/core/messages'
import { RunnableLambda, RunnableSequence } from '@langchain/core/runnables'
import { pipeline, env } from '@huggingface/transformers'
import productModules from '../../modules/product.modules.js'
import dotenv from 'dotenv'

dotenv.config()

const key = process.env.GROQ_API_KEY
env.cacheDir = './.cache'


const llm = new ChatGroq({
    apiKey: key,
    model: 'openai/gpt-oss-20b',
    temperature: 0.3
})

let embeddingPipeline = null
const getEmbeddingModel = async () => {
    if (!embeddingPipeline) {
        embeddingPipeline = pipeline(
            'feature-extraction',
            'Xenova/bge-small-en-v1.5',
            {
                dtype: 'q8'
            }
        )
    }

    return embeddingPipeline
}

export const generateEmbdeddings = async (data) => {
    try {
        const model = await getEmbeddingModel()

        const output = await model(data, {
            pooling: 'mean',
            normalize: true
        })

        const vector = output.tolist()[0] ?? output.tolist()

        if (vector.length !== 384) {
            throw new Error(
                `Bad embedding length: ${vector.length}`
            )
        }

        return vector

    } catch (error) {
        console.error('Embedding generation failed:', error)
        throw error
    }
}
const retrieveBooks = RunnableLambda.from(async (userQuery) => {
    const queryVector = await generateEmbdeddings(userQuery)

    const books = await productModules.aggregate([
        {
            $vectorSearch: {
                index: 'autoembed_index',
                path: 'embedding',
                queryVector,
                numCandidates: 100,
                limit: 4
            }
        },
        {
            $lookup: {
                from: 'categories',
                localField: 'category',
                foreignField: '_id',
                as: 'categoryInfo'
            }
        },
        {
            $unwind: {
                path: '$categoryInfo',
                preserveNullAndEmptyArrays: true
            }
        },
        {
            $project: {
                _id: 0,
                name: 1,
                description: 1,
                author: 1,
                price: 1,
                category: '$categoryInfo.name'
            }
        }
    ])

    console.log('Books retrieved:', books.length)

    return { books, userQuery }
})

const generateAnswer = RunnableLambda.from(async ({ books, userQuery }) => {
const systemPrompt = `You are Bookify AI, a friendly and helpful book assistant.

RULES:
- Answer using ONLY the retrieved book data below.
- Never add or correct facts from your own knowledge.
- All prices are in Indian rupees (₹), never dollars.
- Recommend the most relevant books and briefly say why.
- Reply in short, natural language. Never show raw JSON.
- If the data isn't enough to answer, say exactly:
"Sorry, I don't have enough information to answer that."

RETRIEVED BOOK DATA:
${JSON.stringify(books, null, 2)}`

    const response = await llm.invoke([
        new SystemMessage(systemPrompt),
        new HumanMessage(userQuery)
    ])

    return response.content
})


export const chain = RunnableSequence.from([
    retrieveBooks,
    generateAnswer
])
