import axios from "axios"
const API = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_URL || "http://localhost:5000/api",
    withCredentials: true,
})

export const fetchProducts = async () => {
    try {
        const response = await API.get('/products/all')
        return response.data.data

    } catch (err) {
        throw err
    }
}

export const putelemtincart = async (data) => {
    try {
        
        const items = data.map((item) => ({
            product: item._id,
            quantity: item.quantity
        }
        ))
        const totalPrice = data.reduce((acc,item)=>{
            return acc+(item.price*item.quantity)
        },0)
        const response = await API.patch('/cart/additems',{items,totalPrice});
        return response.data.data

    } catch (err) {
        throw err
    }
}

export const userHistory = async()=>{
    try{
        
        const response  = await API.get('/order/history')
        
        return response.data.data
    
    }catch(err){
        throw err
    }
}

export const search = async({query ,selectedCategory ,sortOrder})=>{
    try{
        const response =  await API.get('/products/search',{
            params:{
                category: selectedCategory,
                sortOrder: sortOrder || null,
                query:query || null
                }
            }
        )
        return response.data.data;
        
    }catch(err){
       throw err
    }
}

export const bookById = async(id)=>{
    try{
        const {data} = await API.get(`/products/getproduct/${id}`);
        return data.data
    }catch(err){
        console.log(err.message)
    }
   
}

export const addreview = async(comment,rating,id)=>{
    try{
         const response = await  API.post(`/review/${id}`,{comment,rating})
            return response.data
    }
    catch(err){
        console.log(err.message)
    }
   

}

export const getReviews = async(id)=>{
    try{
       
        const {data}= await API.get(`/review/getreview/${id}`)
        return data.data
    }catch(err){
        console.log(err.message)
    }

}

export const deleteReview = async(id)=>{
    try{
        const {data} = await API.delete(`/review/deletereview/${id}`)
        return data.success
    }catch(err){
        console.log(err.response.data?.message ||  'Something Went Wrong')
    }
}

export const getAnswer = async(data)=>{
    try{
        const response = await API.post('/ai/query',{data})
       
        return response.data.data
    }catch(err){
        throw new Error(err.response?.data?.message || "Something Went Wrong")
    }

    
    
}

export const getProductsbycategory = async(id)=>{
    try{
        const {data}  = await API.get(`/products/get/${id}`)
        return data.data
    }catch(err){
        throw Error(err.response?.data?.message || 'Something went wrong')
    }
}

