import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";

import { useEffect, useRef } from "react";
import { Trash } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import {
    remove,
    increment,
    decrement,
} from "../../Redux/features/CartSlice";

import { putelemtincart } from "./service/service";
import { useNavigate } from "react-router-dom";
import { showErrorToast } from "../../helper/toast.helper.js";

export default function Example({ isOpen, onOpenChange }) {
    const navigate = useNavigate();

    const firstRender = useRef(true);

    const book = useSelector((state) => state.cart.value) || [];

    const dispatch = useDispatch();

  console.log(book)
    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }

        const timer = setTimeout(() => {
            putelemtincart(book);
        }, 500);

        return () => clearTimeout(timer);
    }, [book]);

   
    const removeFromCart = (id) => {
        dispatch(remove(id));
    };

   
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

   
    const totalprice = book.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className="bg-black text-white border-zinc-800"
            >
                {/* Header */}
                <SheetHeader>
                    <SheetTitle className="text-3xl flex justify-center w-full text-orange-400 font-bold">
                        Your Cart
                    </SheetTitle>

                    <SheetDescription className="text-sm flex justify-center text-gray-400">
                        Review your cart items and proceed to checkout.
                    </SheetDescription>
                </SheetHeader>

                {/* Cart Items */}
                <div className="flex flex-col flex-1 overflow-y-auto p-2 custom-scrollbar scrollContainer">
                    <div>
                        {book.length === 0 ? (
                            <div className="flex justify-center items-center h-40">
                                <p className="text-zinc-500 text-sm">
                                    Your cart is empty.
                                </p>
                            </div>
                        ) : (
                            book.map((books) => {


                                const maxAvailableStock = Number(
                                    books.stock
                                );

                                const currentQuantity = Number(
                                    books.quantity
                                );

                                const isMaxStockReached =
                                    currentQuantity >= maxAvailableStock;

                                const isOutOfStock =
                                    maxAvailableStock <= 0;

                                return (
                                    <div
                                        key={books._id}
                                        className="flex items-center gap-4 p-4 border-b border-zinc-800"
                                    >
                                        {/* Book Image */}
                                        <img
                                            src={books?.image}
                                            alt={books?.name}
                                            className="w-16 h-20 object-cover rounded"
                                        />

                                        <div className="flex justify-between w-full items-center">
                                            {/* Book Information */}
                                            <div>
                                                <h3 className="text-sm font-medium">
                                                    {books?.name}
                                                </h3>

                                                <p className="text-xs text-gray-400">
                                                    {books?.author}
                                                </p>

                                                <p className="text-sm font-semibold text-zinc-300">
                                                    ₹ {books?.price}
                                                </p>

                                             
                                                {isMaxStockReached &&
                                                    !isOutOfStock && (
                                                        <p className="text-[10px] text-orange-400 mt-1 font-medium">
                                                            Max stock limit
                                                            reached
                                                        </p>
                                                    )}

                                                
                                                {isOutOfStock && (
                                                    <p className="text-[10px] text-red-500 mt-1 font-medium">
                                                        Out of stock
                                                    </p>
                                                )}
                                            </div>

                                            
                                            <div className="flex flex-col items-center gap-3">
                                                
                                                <button
                                                    className="cursor-pointer"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        removeFromCart(
                                                            books._id
                                                        );
                                                    }}
                                                >
                                                    <Trash
                                                        size={20}
                                                        color="red"
                                                    />
                                                </button>

                                                
                                                <div className="flex items-center bg-neutral-900 border border-zinc-800 rounded-xl overflow-hidden w-fit shadow-md">
                                                   
                                                    <button
                                                        className={`w-8 h-7 flex items-center justify-center transition-colors ${
                                                            currentQuantity <= 1
                                                                ? "text-zinc-600 cursor-not-allowed"
                                                                : "text-neutral-400 cursor-pointer hover:bg-zinc-800"
                                                        }`}
                                                        disabled={
                                                            currentQuantity <=
                                                            1
                                                        }
                                                        onClick={(e) => {
                                                            e.preventDefault();

                                                            decrementQuantity(
                                                                books._id
                                                            );
                                                        }}
                                                    >
                                                        −
                                                    </button>

                                                    
                                                    <input
                                                        type="number"
                                                        readOnly
                                                        value={
                                                            currentQuantity
                                                        }
                                                        className="w-8 h-7 text-center outline-none font-semibold text-white pointer-events-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                                    />

                                                    
                                                    <button
                                                        className={`w-8 h-7 flex items-center justify-center transition-colors ${
                                                            isMaxStockReached ||
                                                            isOutOfStock
                                                                ? "text-zinc-600 cursor-not-allowed bg-zinc-800/40"
                                                                : "text-neutral-400 cursor-pointer hover:bg-zinc-800"
                                                        }`}
                                                        disabled={
                                                            isMaxStockReached ||
                                                            isOutOfStock
                                                        }
                                                        onClick={(e) => {
                                                            e.preventDefault();

                                                            incrementQuantity(
                                                                books._id,
                                                                currentQuantity,
                                                                maxAvailableStock
                                                            );
                                                        }}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

               
                {book.length > 0 && (
                    <div className="flex gap-4 flex-col sticky p-4 bg-black border-t border-zinc-800">
                        <div>
                            <p className="text-green-400  mb-1">
                                Total: ₹ {totalprice.toFixed(2)}
                            </p>
                        </div>

                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                navigate("/dialog");
                            }}
                            className="w-full bg-orange-600 hover:bg-orange-700 transition-colors py-2 outline-none text-xl rounded-2xl text-white"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}