import React, { useEffect, useState } from 'react';
import { addreview, getReviews, deleteReview } from './service/service';
import { Trash } from 'lucide-react';
import { useUser } from '@clerk/clerk-react';
import { showErrorToast } from "../../helper/toast.helper.js";

const Review = ({ id }) => {
    const [comment, setComment] = useState("");
    const [ratingnum, setratingnum] = useState(5);
    const [allReviews, setAllReviews] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const { user } = useUser();
    const userid = user?.id;

    const deleteit = async (reviewId) => {
        try {
            const success = await deleteReview(reviewId);
            if (success) {
                setAllReviews((prev) => prev.filter((value) => value._id !== reviewId));
            }
        } catch (err) {
            console.error("Failed to delete review:", err?.message || err);
        }
    };

    useEffect(() => {
        const fetchComments = async () => {
            if (!id) return;
            setIsLoading(true);
            try {
                const data = await getReviews(id);
                setAllReviews(data || []);
            } catch (err) {
                console.error("Failed to load reviews:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchComments();
    }, [id]);

    const handleSubmit = async () => {
        if (!comment.trim()) {
            showErrorToast("Please add a comment first!");
            return;
        }
        try {
            const response = await addreview(comment, ratingnum, id);
            const newReviewObj = response?.data || {
                _id: Date.now().toString(),
                comment: comment,
                rating: ratingnum,
                user: userid
            };

            setAllReviews((prev) => [newReviewObj, ...prev]);
            setComment("");
            setratingnum(5);
        } catch (err) {
            showErrorToast("Can't post the review right now");
        }
    };

    return (
        <div className='Review flex flex-col lg:flex-row items-start justify-center w-full gap-6 p-2 sm:p-4 bg-zinc-900'>

            
            <div className='bg-zinc-950 text-white mt-2 shadow-xl flex flex-col border-dashed gap-3 sm:gap-4 w-full lg:w-5/12 border-zinc-900 rounded-xl sm:rounded-2xl p-3.5 sm:p-5'>
                <h1 className='text-base sm:text-lg font-semibold text-slate-100'>Add Review</h1>

               
                <div className='text-2xl sm:text-3xl flex gap-1.5'>
                    {[1, 2, 3, 4, 5].map((num) => (
                        <button
                            key={num}
                            type="button"
                            className={(num <= ratingnum) ? 'text-orange-400 cursor-pointer scale-105 transition' : 'text-zinc-600 cursor-pointer hover:text-zinc-500 transition'}
                            onClick={() => setratingnum(num)}
                            aria-label={`Rate ${num} out of 5 stars`}
                        >
                            ★
                        </button>
                    ))}
                </div>

                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    className='border-2-dotted px-3 py-2 text-xs sm:text-sm rounded-lg sm:rounded-xl bg-zinc-900 border-slate-800 text-slate-200 focus:outline-none focus:border-orange-500 transition resize-none'
                    placeholder='Add Your Comments...'
                />

              
                <button
                    onClick={handleSubmit}
                    className='bg-orange-500 hover:bg-orange-600 text-white font-medium text-xs sm:text-sm py-2 rounded-lg sm:rounded-xl transition active:scale-[0.98]'
                >
                    Submit
                </button>
            </div>

          
            <div className='Comments w-full lg:w-7/12 max-h-[450px] overflow-y-auto pr-1 sm:pr-2 custom-scrollbar'>
                <h1 className='text-lg sm:text-xl font-bold text-zinc-200 mb-3 sm:mb-4 flex items-center gap-2'>
                    <span>Comments</span>
                    <span className='text-xs font-normal text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded-full'>
                        {allReviews.length}
                    </span>
                </h1>

                {isLoading ? (
                    <div className="text-zinc-500 text-xs sm:text-sm italic">Loading feed records...</div>
                ) : allReviews.length === 0 ? (
                    <div className="text-zinc-500 text-xs sm:text-sm italic bg-zinc-950/40 border border-dashed border-zinc-800 p-4 sm:p-6 text-center rounded-xl">
                        No reviews posted yet. Be the first to leave one!
                    </div>
                ) : (
                    <div className="flex flex-col gap-3 sm:gap-4">
                        {allReviews.map((rev) => (
                            <div key={rev._id || rev.id} className='w-full p-3.5 sm:p-4 gap-3 rounded-xl flex items-start justify-between bg-zinc-950 border border-zinc-900 shadow-md'>
                                
                                
                                <div className='text-white text-xs flex-1 pr-2'>
                                    <h2 className='mb-1 text-xs sm:text-sm font-semibold text-blue-400'>
                                        {rev.user?.username || rev.username || "Anonymous User"}
                                    </h2>
                                    <p className='text-zinc-300 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words'>
                                        {rev.comment}
                                    </p>
                                </div>

                                
                                <div className='flex flex-col sm:flex-row items-end sm:items-center gap-2 select-none pt-0.5 shrink-0'>
                                    <div className='text-orange-400 text-sm sm:text-base tracking-widest'>
                                        {"★".repeat(rev.rating || rev.ratingnum || 5)}
                                        {"☆".repeat(5 - (rev.rating || rev.ratingnum || 5))}
                                    </div>
                                    
                                    {(userid === rev.user || rev.user === import.meta.env.VITE_EMAIL) && (
                                        <button
                                            onClick={() => deleteit(rev._id)}
                                            className='cursor-pointer text-zinc-400 hover:text-red-400 transition p-1'
                                            title="Delete review"
                                            aria-label="Delete review"
                                        >
                                            <Trash size={16} className='sm:w-4 sm:h-4' />
                                        </button>
                                    )}
                                </div>

                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
};

export default Review;