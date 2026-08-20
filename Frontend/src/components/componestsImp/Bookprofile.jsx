import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, add, fetchCart } from '../../Redux/features/CartSlice';
import { showErrorToast } from "../../helper/toast.helper.js";
import {  bookById } from './service/service';
import Navbar from './Navbar';
import Review from './Review';

const Bookprofile = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const obook = useSelector((state) => state.cart.value) || [];

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const getBook = async () => {
      try {
        setLoading(true);
        const response = await bookById(id);
        setBook(response);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch book details');
      } finally {
        setLoading(false);
      }
    };
    if (id) getBook();
    dispatch(fetchCart());
  }, [id, dispatch]);

  const incrementQuantity = (bookId, currentQty, maxStock) => {
    if (currentQty >= maxStock) {
      showErrorToast("Cannot add more items. Maximum stock limit reached.");
      return;
    }
    dispatch(increment(bookId));
  };

  const decrementQuantity = (bookId) => {
    dispatch(decrement(bookId));
  };

  const addtoCart = (currentBook) => {
    dispatch(add(currentBook));
  };

  if (loading) {
    return (
      <div className="w-screen h-screen bg-zinc-900 flex justify-center items-center">
        <h1 className="text-white text-lg">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-screen h-screen bg-zinc-900 flex justify-center items-center">
        <h1 className="text-red-500 text-lg">{error}</h1>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="w-screen h-screen bg-zinc-900 flex justify-center items-center">
        <h1 className="text-white text-lg">Book not found</h1>
      </div>
    );
  }

  const cartItem = obook.find((item) => item._id === book._id);
  const maxAvailableStock = book.quantity;

  return (
    <div className="flex flex-col w-[100%] h-[100%]  bg-zinc-900  overflow-x-hidden ">
      <Navbar />

      <div className="flex-1 flex justify-center items-start px-4 py-6">
        <div className="flex flex-col md:flex-row gap-4 bg-zinc-800 rounded-lg shadow-xl overflow-hidden w-full max-w-3xl">


          <div className="w-full md:w-[40%] flex justify-center items-center p-4 bg-zinc-900">
            <img
              className="h-[320px] max-w-full object-cover rounded-md shadow-md hover:scale-105 transition-all duration-300"
              src={book.image}
              alt={book.name}
            />
          </div>


          <div className="w-full md:w-[60%] p-5 flex flex-col justify-between gap-4 text-white">

            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-orange-400 transition-colors duration-200 mb-2 group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to Home
              </Link>

              <p className="text-orange-400 text-xs font-medium mb-1">
                {book?.category?.name || 'Uncategorized'}
              </p>

              <h1 className="text-2xl font-bold mb-1 leading-tight">
                {book.name}
              </h1>

              <h2 className="text-sm text-zinc-400">
                By {book.author}
              </h2>
            </div>

           
            <div className="flex justify-between items-end border-t border-b border-zinc-700/50 py-2">
              <div>
                <p className="text-zinc-400 text-xs">Price</p>
                <h1 className="text-xl font-bold text-green-400">
                  ₹{book.price}
                </h1>
              </div>
              <p className="text-[11px] text-orange-400 font-medium">
                Stock: {maxAvailableStock}
              </p>
            </div>


            <div>
              <h2 className="text-sm font-semibold mb-1">
                Synopsis
              </h2>
              <div className="max-h-[100px] overflow-y-auto pr-2 scrollContainer">
                <p className="text-zinc-300 text-xs leading-relaxed">
                  {book.description}
                </p>
              </div>
            </div>


            <div className="flex items-center gap-3 mt-1 h-10">
              {!cartItem ? (
                <button
                  onClick={() => addtoCart(book)}
                  disabled={maxAvailableStock <= 0}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-all duration-200 h-full ${maxAvailableStock <= 0
                      ? "bg-zinc-700 text-zinc-400 cursor-not-allowed w-full md:w-auto"
                      : "bg-blue-600 hover:bg-blue-700 text-white hover:scale-[1.01]"
                    }`}
                >
                  {maxAvailableStock <= 0 ? "Out of Stock" : "Add To Cart"}
                </button>
              ) : (
                <div className="flex items-center bg-neutral-900 border border-zinc-700 rounded-md overflow-hidden h-full shadow-sm">
                  <button
                    onClick={() => decrementQuantity(book._id)}
                    className="w-8 h-full flex items-center justify-center text-neutral-400 text-base font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    −
                  </button>

                  <input
                    type="number"
                    readOnly
                    value={cartItem.quantity}
                    className="w-8 h-full text-center outline-none font-bold text-xs text-white pointer-events-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />

                  <button
                    onClick={() => incrementQuantity(book._id, cartItem.quantity, maxAvailableStock)}
                    disabled={cartItem.quantity >= maxAvailableStock}
                    className={`w-8 h-full flex items-center justify-center text-base font-medium transition-colors ${cartItem.quantity >= maxAvailableStock
                        ? "text-zinc-600 cursor-not-allowed bg-zinc-800/40"
                        : "text-neutral-400 hover:bg-zinc-800 cursor-pointer"
                      }`}
                  >
                    +
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      <Review id={id} />
    </div>
  );
};

export default Bookprofile;