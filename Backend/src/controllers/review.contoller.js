import { reviewModel } from "../modules/review.module.js";
import { ApiError } from "../utilities/apiError.js"
import Apiresponse from "../utilities/apiResponse.js"
import { asyncHandeler } from "../utilities/asyncHandler.js"

export const reviewController = asyncHandeler(async (req, res) => {

    const { Id } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user;

    if (!rating || !comment) {
        throw new ApiError(400, "Rating and comment fields are required.");
    }
    const review = await reviewModel.create({
        user: userId,
        product: Id,
        rating: Number(rating),
        comment: comment.trim(),
        username: req.authUser.name
    });

    if (!review) {
        throw new ApiError(500, "Something went wrong while compiling the review document.");
    }


    return res.status(201).json(
        new Apiresponse(201, review, 'Review has been posted successfully!')
    );
});

const getProductReviews = asyncHandeler(async (req, res) => {
    const { productId } = req.params
   
    const reviews = await reviewModel.find({ product: productId }).select('-product')
     
    if (!reviews) {
        throw new ApiError(404, 'Reviews Not Found')
    }
    res.status(200).json(
        new Apiresponse(200, reviews, 'Reviews fetched successfully')
    )
})

const deleteReview = asyncHandeler(async (req, res) => {
    const { reviewId } = req.params
    const user = req.user;
    const authenticate = await reviewModel.findById(reviewId) 
    if (!authenticate) {
        throw new ApiError(404, 'Review Not Found')
    }
    if (String(authenticate.user) !== user && req.authUser.role !== "admin") {
        throw new ApiError(403,'Forbideen User')
    }
    await reviewModel.findByIdAndDelete(reviewId)
    res.status(204).json(
        new Apiresponse(204,null, 'Review deleted successfully')
    )
})

export { getProductReviews, deleteReview }
