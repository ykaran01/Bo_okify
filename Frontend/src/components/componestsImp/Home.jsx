import { useState, useEffect } from "react";
import { fetchProducts, getProductsbycategory } from "./service/service";
import Navbar from "./Navbar";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  add,
  fetchCart,
} from "../../Redux/features/CartSlice";

import { fetchCategory } from "../../Redux/features/CategorySlice";
import { showErrorToast } from "../../helper/toast.helper.js";
import { useNavigate } from "react-router-dom";
import { RAG } from "./RAG";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("a");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const obook = useSelector((state) => state.cart.value) || [];

  const categories =
    useSelector((state) => state.category?.values) || [];

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setBooks(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };


  useEffect(() => {
    loadProducts();
    dispatch(fetchCart());
    dispatch(fetchCategory());
  }, [dispatch]);


  const handleCategoryChange = async (e) => {
    const value = e.target.value;


    setSelectedCategory(value);

    if (value === "a") {
      await loadProducts();
      return;
    }

    try {
      const data = await getProductsbycategory(value);
      setBooks(data || []);
    } catch (error) {
      console.error("Error fetching products by category:", error);
      setBooks([]);
    }
  };


  const selectedCategoryName =
    selectedCategory === "a"
      ? "Featured Books"
      : categories.find(
          (category) => category._id === selectedCategory
        )?.name || "Books";
  const incrementQuantity = (id, currentQty, maxStock) => {
    if (currentQty >= maxStock) {
      showErrorToast(
        "Cannot add more items. Maximum stock limit reached."
      );
      return;
    }

    dispatch(increment(id));
  };

  const decrementQuantity = (id) => {
    dispatch(decrement(id));
  };

  const addtoCart = (book) => {
    dispatch(add(book));
  };

  const BookCard = ({ book }) => {
    const cartItem = obook.find(
      (item) => item._id === book._id
    );

    const maxAvailableStock = Number(book.quantity) || 0;

    const maxReached =
      cartItem &&
      cartItem.quantity >= maxAvailableStock;

    return (
      <HoverCard openDelay={700} closeDelay={100}>
        <HoverCardTrigger asChild>
          <div className="bg-zinc-900 p-3 rounded-xl flex flex-col justify-between h-full border border-zinc-800 hover:border-zinc-700 duration-200">

            <div>
             
              <div
                className="flex justify-center items-center h-40 sm:h-44 w-full mb-3 bg-zinc-950/40 rounded-lg overflow-hidden cursor-pointer"
                onClick={() =>
                  navigate(`/book/${book._id}`)
                }
              >
                <img
                  src={book.image}
                  alt={book.name}
                  className="max-h-full max-w-full object-contain hover:scale-105 transition duration-300"
                />
              </div>

           
              <h3 className="font-semibold text-xs sm:text-sm line-clamp-2 min-h-[2.25rem] text-zinc-200">
                {book.name}
              </h3>

             
              <p className="text-[11px] sm:text-xs text-zinc-500 mt-1 truncate">
                {book.author}
              </p>
            </div>

          
            <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-800 gap-2">

             
              <p className="text-xs sm:text-sm font-bold text-green-500">
                ₹ {book.price}
              </p>

           
              {!cartItem ? (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    addtoCart(book);
                  }}
                  disabled={maxAvailableStock <= 0}
                  className={`rounded-lg text-[10px] sm:text-xs font-medium px-2.5 py-1.5 ${
                    maxAvailableStock <= 0
                      ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                      : "bg-orange-500 hover:bg-orange-600 text-white"
                  }`}
                >
                  {maxAvailableStock <= 0
                    ? "OOS"
                    : "Add"}
                </button>
              ) : (
                <div className="flex items-center bg-neutral-900 border border-zinc-700 rounded-lg overflow-hidden">

                  
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      decrementQuantity(book._id);
                    }}
                    className="w-6 h-6 text-xs text-neutral-400 hover:bg-zinc-800"
                  >
                    −
                  </button>

                 
                  <input
                    type="number"
                    readOnly
                    value={cartItem.quantity}
                    className="w-7 h-6 text-center text-[10px] font-semibold text-white bg-transparent outline-none"
                  />

                
                  <button
                    onClick={(e) => {
                      e.preventDefault();

                      incrementQuantity(
                        book._id,
                        cartItem.quantity,
                        maxAvailableStock
                      );
                    }}
                    disabled={maxReached}
                    className={`w-6 h-6 text-xs ${
                      maxReached
                        ? "text-zinc-600 cursor-not-allowed"
                        : "text-neutral-400 hover:bg-zinc-800"
                    }`}
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        </HoverCardTrigger>

        {/* Hover Card */}
        <HoverCardContent
          side="bottom"
          className="bg-[#1e1e1e] border-zinc-800 text-white w-64"
        >
          <h3 className="text-sm font-bold mb-1">
            {book.name}
          </h3>

          <p className="text-xs text-gray-400 mb-2">
            By {book.author}
          </p>

          <p className="text-[11px] text-orange-400 mb-3">
            Stock available: {maxAvailableStock}
          </p>

          <p className="text-xs text-zinc-300 leading-relaxed">
            {book.description
              ? `${book.description.slice(0, 100)}...`
              : "No description available."}
          </p>

          <div
            onClick={() =>
              navigate(`/book/${book._id}`)
            }
            className="text-blue-400 text-xs mt-3 cursor-pointer hover:underline"
          >
            View Details →
          </div>
        </HoverCardContent>
      </HoverCard>
    );
  };

  return (
    <div className="bg-black min-h-screen text-zinc-100 overflow-x-hidden w-full">

      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 pb-16">

      
        <section className="mb-10">
          <div className="w-full overflow-hidden rounded-2xl border border-zinc-800">
            <a href="#books">
              <img
                src="main.png"
                alt="Bookify - Your Ultimate Bookstore"
                className="w-full h-auto cursor-pointer hover:scale-[1.01] transition duration-300"
              />
            </a>
          </div>
        </section>

    
        <section id="books">

       
          <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">

            <div className="flex items-center gap-3">
              <div className="h-6 w-1 bg-orange-500 rounded-full" />

              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {selectedCategoryName}
              </h2>
            </div>

           
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="bg-zinc-900 border border-zinc-800 text-zinc-200 text-sm rounded-lg px-3 py-2 outline-none focus:border-orange-500 cursor-pointer"
            >
              <option value="a">
                All Categories
              </option>

              {categories.map((cat) => (
                <option
                  key={cat._id}
                  value={cat._id}
                >
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

         
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-5">

            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
              />
            ))}

          </div>

       
          {books.length === 0 && (
            <div className="flex justify-center items-center py-20 text-zinc-500">
              No books found in this category.
            </div>
          )}
        </section>
      </main>

      
      <div className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full border-2 border-white bg-gradient-to-br from-white via-pink-400 to-pink-600 flex items-center justify-center shadow-lg">
        <RAG />
      </div>

      
      <footer className="border-t border-zinc-800 bg-zinc-900">
      </footer>

    </div>
  );
}