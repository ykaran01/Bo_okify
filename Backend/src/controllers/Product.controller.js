import Apiresponse from "../utilities/apiResponse.js";
import { asyncHandeler } from "../utilities/asyncHandler.js";
import productModule from "../modules/product.modules.js";
import { categoryModule } from "../modules/category.modules.js";
import { ApiError } from "../utilities/apiError.js";
import uploadOnCloudnary from "../utilities/cloundnary.js";
import { bookesQueueFun } from "../RAG/BullMQ/bullmq.js";
import { redisConnection } from "../db/connectDb.js";



const redis = redisConnection

export const createCategory = asyncHandeler(async (req, res) => {
    const { name } = req.body;
    if (!name) throw new ApiError(400, "Category name is required");

    const existing = await categoryModule.findOne({ name });
    if (existing) throw new ApiError(400, "Category already exists");

    const category = await categoryModule.create({ name: name });
    res.status(201).json(new Apiresponse(201, category, "Category created"));
});

export const getAllCategories = asyncHandeler(async (req, res) => {
    const cachedCategories = await redisConnection.get("category_01");
    if(cachedCategories){
         return res.status(200).json(new Apiresponse(200, JSON.parse(cachedCategories), "Fetched all categories"));
    }
    const categories = await categoryModule.find();
    await redisConnection.set("category_01",JSON.stringify(categories) ,"EX",800)
    res.status(200).json(new Apiresponse(200, categories, "Fetched all categories"));
});

export const addProducts = asyncHandeler(async (req, res) => {
    const file = req.file?.path;
    const { name, description, price, quantity, category, author } = req.body;

    if (!file || !name || !price || !description || !quantity || !category) {
        throw new ApiError(400, 'Missing required fields or file');
    } 
    const uploader = await uploadOnCloudnary(file);
    
    const product = await productModule.create({
        name,
        description,
        price,
        quantity,
        image: uploader.url,
        category,
        author: author || "unknown"
    });

    await bookesQueueFun(product)
    res.status(201).json(new Apiresponse(201, product, 'Product created successfully'));
});

export const getProductsByCategory = asyncHandeler(async (req, res) => {
    const { categoryId } = req.params;
    const {page=1,limit=10} = req.query
    const key = `product_${categoryId}_${page}_${limit}`
    const the_products = await redis.get(key)
    if(the_products){
        return res.status(200).json(new Apiresponse(200,JSON.parse(the_products), 'Fetched products by category'));
    }

    const products = await productModule.find({ category: categoryId }).populate('category').select('-embeddig -craetedAt -updatedAt');
    await redis.set(key,JSON.stringify(products),'EX',600);
    res.status(200).json(new Apiresponse(200, products, 'Fetched products by category'));
});

export const searchProducts = asyncHandeler(async (req, res) => {
    const { query, category ,sortOrder} = req.query;
    let filter = {};
    if (query && query!="null") {
        filter.$or = [
            { name: { $regex: query, $options: 'i' } },
            { description: { $regex: query, $options: 'i' } },
            {author: { $regex: query, $options: 'i' } }
        ];
    }
    let sort = {}
    if(!sortOrder || sortOrder === 'null'){
        sort.createdAt = 1;
    }
    else {
        sort.price = Number(sortOrder)
    }
   
    if (category && category != 'null') {
        filter.category = category
    };
    
    const products = await productModule.find(filter).populate('category').sort(sort).select('-embdedding');
    
    res.status(200).json(new Apiresponse(200, products, 'Search results'));
});

export const getProductById = asyncHandeler(async (req, res) => {
    const key = `key_${req.params.id}`
    const values  = await redis.get(key)
    if(values){
        return res.status(200).json(new Apiresponse(200,JSON.parse(values), 'Product fetched'));
    }
    const product = await productModule.findById(req.params.id).populate('category').select('-embedding');
    if (!product) throw new ApiError(404, 'Product Not Found');
    await redis.set(key,JSON.stringify(product),'EX',160)
    res.status(200).json(new Apiresponse(200, product, 'Product fetched'));
});

export const deleteProduct = asyncHandeler(async (req, res) => {
    const product = await productModule.findOneAndDelete({ _id: req.params.id });
    if (!product) throw new ApiError(404, 'Product Not Found or Unauthorized');
    res.status(200).json(new Apiresponse(200, product, 'Product deleted'));
});

export const updateProduct = asyncHandeler(async (req, res) => {
    const { name, description, price, quantity ,author} = req.body;
    let updateData = {};
    if (name) {
        updateData.name = name;
    }
    if (description) {
        updateData.description = description;
    }
    if (price) {
        updateData.price = Number(price);
    }
    if (quantity) {
        updateData.quantity = Number(quantity);
    }
    if(author){
        updateData.author = author
    }
    const product = await productModule.findOneAndUpdate(
        { _id: req.params.id },
        updateData,
    );
    await bookesQueueFun(product)
    if (!product) throw new ApiError(404, 'Product Not Found or Unauthorized');
    res.status(200).json(new Apiresponse(200, product, 'Product updated'));
}
);

export const getAllProducts = asyncHandeler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const key = `product${page}_${limit}`
    const cache = await redis.get(key)
    if(cache){
        return res.status(200).json(new Apiresponse(200, JSON.parse(cache), 'Fetched all products'));
    }
    const products = await productModule.find()
        .skip((page - 1) * limit)
        .limit(Number(limit)).populate("category").select(" -embedding  ");
    await redis.set(key,JSON.stringify(products),'EX',1200);
    res.status(200).json(new Apiresponse(200, products, 'Fetched all products'));
}
);

export const deleteCategory = asyncHandeler(async (req, res) => {
    const category = await categoryModule.findOneAndDelete({ name: req.params.name })
    if (!category) {
        throw new ApiError(404, "Category Not Found")
    }
    res.status(200).json(
        new Apiresponse(200,null, 'category deleted succesfully')
    )
})


