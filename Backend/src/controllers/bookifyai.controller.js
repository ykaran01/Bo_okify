import { asyncHandeler } from "../utilities/asyncHandler.js";
import { chain } from "../RAG/HuggingFace/huugigface.js";
import Apiresponse from "../utilities/apiResponse.js";


export const  bookifyAI = asyncHandeler (async(req,res)=>{

    const {data} = req.body 
   
    const response  = await chain.invoke(data)
    
   
    res.status(200).json(new Apiresponse(200,{role:"Ai",response:response}))

})
