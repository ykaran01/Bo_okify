import React, { useState } from 'react';
import Navbar from '../Navbar';
import { addproduct } from './service/service.js';
import { PackagePlus } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CirclePlus } from 'lucide-react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCategory } from '@/Redux/features/CategorySlice';
import { showSuccessToast, showErrorToast } from '@/helper/toast.helper.js';

const Addproduct = () => {
    const navigate =  useNavigate()
    const categories = useSelector((state) => state.category.values)
    const [loading, setLoading] = useState(false);
    const initialFormState = {
        name: '',
        author: '',
        price: '',
        category: 'Uncategorized',
        description: '',
        quantity: ''
    };
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchCategory());
    }, [dispatch]);

    const [product, setProduct] = useState(initialFormState);
    const [file, setFile] = useState(null);

    const change = (e) => {
        const f = e.target.files[0];
        if (f) setFile(f);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!product.name || !product.price || !file || !product.category || !product.quantity) {
            showErrorToast("Please fill in all required fields.");
            return
        }
        const formdata = new FormData();
        for (let key in product) {
            formdata.append(key, product[key]);
        }
        formdata.append("image", file);
        try {
            setLoading(true);
            await addproduct(formdata);
            showSuccessToast("Product added successfully.");
            setLoading(false);
            setFile(null);
            setProduct(initialFormState);
        } catch (error) {
            console.error("Failed to add product:", error);
            setLoading(false);
            showErrorToast("Failed to add product.");
        }
    };

    const inputClass = "bg-black border border-neutral-800 text-sm rounded-lg px-3 py-2.5 text-white placeholder-neutral-600  outline-none transition w-full";

    return (
        <div className='flex flex-col w-full'>
            
            <div className="min-h-screen bg-black text-neutral-100 font-sans">

                
                <div className="border-b border-neutral-900 px-6 md:px-10 py-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
                            <span className="text-blue-500"><PackagePlus size={28} /></span>
                            Add New Book Product
                        </h2>
                        <p className="text-sm text-neutral-500 mt-1.5">Fill out the details below to add this book to your shop.</p>
                    </div>
                    <button
                        onClick={(e)=>{
                            e.preventDefault()
                            navigate('/category')
                        }}
                        className='shrink-0 bg-neutral-900 border border-neutral-700 flex items-center gap-1.5 px-4 py-2.5 transition-all hover:border-blue-600 hover:text-blue-400 active:scale-[0.98] text-xs text-neutral-300 font-semibold rounded-lg'
                    >
                        <CirclePlus size={16} />
                        <span>New Category</span>
                    </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="px-6 md:px-10 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

                    {/* Left: main fields */}
                    <div className="lg:col-span-2 space-y-6">

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-neutral-400">Book Title *</label>
                            <input
                                type="text"
                                name="name"
                                value={product.name}
                                onChange={handleChange}
                                placeholder="e.g., The Great Gatsby"
                                className={inputClass}
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-neutral-400">Author Name</label>
                                <input
                                    type="text"
                                    name="author"
                                    value={product.author}
                                    onChange={handleChange}
                                    placeholder="e.g., F. Scott Fitzgerald"
                                    className={inputClass}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-neutral-400">Price (₹) *</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={product.price}
                                    onChange={handleChange}
                                    placeholder="0"
                                    min={1}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className='flex flex-col gap-1.5'>
                                <label className="text-xs font-semibold text-neutral-400">Genre / Category *</label>
                                <select
                                    name="category"
                                    value={product.category}
                                    onChange={handleChange}
                                    className={`${inputClass} cursor-pointer font-medium`}
                                >
                                    {categories.map((cat) => (
                                        <option key={cat._id} value={cat._id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className='flex flex-col gap-1.5'>
                                <label className="text-xs font-semibold text-neutral-400">Quantity *</label>
                                <input
                                    name='quantity'
                                    type="number"
                                    value={product.quantity}
                                    onChange={handleChange}
                                    placeholder='e.g., 2'
                                    min={1}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-neutral-400">Book Description</label>
                            <textarea
                                name="description"
                                rows="8"
                                value={product.description}
                                onChange={handleChange}
                                placeholder="Write a brief summary or notes about the book..."
                                className={`${inputClass} resize-none`}
                            />
                        </div>

                    </div>

                    {/* Right: image + submit, sticky on scroll */}
                    <div className="lg:col-span-1">
                        <div className="lg:sticky lg:top-8 space-y-6">

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-neutral-400">Product Image *</label>
                                <div className="bg-black border border-neutral-800 border-dashed rounded-xl w-full aspect-[3/4] flex flex-col items-center justify-center gap-3 hover:border-neutral-700 transition p-6 text-center">
                                    <label className="flex flex-col items-center gap-3 cursor-pointer w-full">
                                        <span className="bg-neutral-800 hover:bg-neutral-700 text-white text-xs px-4 py-2 rounded-lg font-semibold border border-neutral-700 transition">
                                            Choose File
                                        </span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={change}
                                            className="hidden"
                                        />
                                        <span className="text-xs text-neutral-500 truncate max-w-full px-2">
                                            {file ? file.name : "No file chosen"}
                                        </span>
                                    </label>
                                </div>
                            </div>

                            <div className="bg-neutral-950 border border-neutral-900 rounded-xl p-5 space-y-4">
                                <div className="flex justify-between text-xs">
                                    <span className="text-neutral-500">Title</span>
                                    <span className="text-neutral-300 truncate max-w-[140px]">{product.name || "—"}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-neutral-500">Price</span>
                                    <span className="text-neutral-300">{product.price ? `₹${product.price}` : "—"}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-neutral-500">Quantity</span>
                                    <span className="text-neutral-300">{product.quantity || "—"}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 disabled:text-neutral-500 disabled:cursor-not-allowed text-white font-bold text-sm py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                            >
                                {loading && (
                                    <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                                )}
                                {loading ? "Saving..." : "Save Product to Shop"}
                            </button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Addproduct;