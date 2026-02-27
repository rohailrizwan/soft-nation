"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
import {  FiArrowLeft, FiMinus, FiPlus, FiSearch, FiLoader } from "react-icons/fi";
import { fetchProductById, fetchProducts, Product } from "@/app/api/api";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/footer";
import Container from "@/app/components/container";
import Link from "next/link";



function useDebounce<T>(value: T, delay: number): T {
    const [debounced, setDebounced] = useState<T>(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debounced;
}


function Stars({ count }: { count: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
                <FaStar
                    key={s}
                    className={`text-[14px] ${s <= count ? 'text-[#FFB501]' : 'text-[#BCBCBC]'}`}
                />
            ))}
        </div>
    );
}


function DetailSkeleton() {
    return (
        <div className="flex flex-col md:flex-row gap-8 animate-pulse">
            <div className="w-full md:w-80 h-80 bg-gray-200 rounded-xl flex-shrink-0" />
            <div className="flex-1 space-y-4 pt-2">
                <div className="h-4 bg-gray-200 rounded w-1/4" />
                <div className="h-6 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
                <div className="h-8 bg-gray-200 rounded w-40 mt-2" />
                <div className="flex gap-3">
                    <div className="h-10 bg-gray-200 rounded w-28" />
                    <div className="h-10 bg-gray-200 rounded w-36" />
                    <div className="h-10 bg-gray-200 rounded w-10" />
                </div>
            </div>
        </div>
    );
}


export default function ProductDetailPage() {
    const { slug } = useParams<{ slug: string }>();
    console.log(slug, "id");

    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [wishlisted, setWishlisted] = useState(false);


    const [searchInput, setSearchInput] = useState("");
    const [searchResults, setSearchResults] = useState<Product[]>([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const allProductsRef = useRef<Product[]>([]);

    const debouncedSearch = useDebounce(searchInput, 400);

    const discountPercent = product ? Math.round(10 + (product.id % 20)) : 0;
  


    useEffect(() => {
        if (!slug) return;
        setLoading(true);
        setError(false);
        setProduct(null);

        fetchProductById(slug)
            .then((data: Product) => {
                console.log(data);
                setProduct(data);
            })
            .catch(() => {
                setError(true);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [slug]);

    useEffect(() => {
        fetchProducts().then((data) => {
            setAllProducts(data);
            allProductsRef.current = data;
        });
    }, []);

    useEffect(() => {
        const query = debouncedSearch.trim().toLowerCase();

        if (!query) {
            setSearchResults([]);
            setSearchLoading(false);
            return;
        }

        setSearchLoading(true);

        const results = allProductsRef.current.filter(
            (p) =>
                p.title.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
        );

        setSearchResults(results);
        setSearchLoading(false);
    }, [debouncedSearch]);

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-white py-20">
                <Container>
                    <div>
  
                        <button
                            onClick={() => router.back()}
                            className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer font-poppins font-medium  mb-6"
                        >
                            <FiArrowLeft size={16} />
                            Back to results
                        </button>


                        <div className="mb-20">
                            {loading ? (
                                <DetailSkeleton />
                            ) : error || !product ? (
                                <div className="flex items-center justify-center py-20 text-gray-400 text-sm">
                                    Product not found.
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div className="w-full  flex-shrink-0 border border-[#165DBA] border-[1px] p-4 h-[418px]">
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>

                                    <div className="flex-1 min-w-0 flex flex-col justify-center">

                                        <p className="text-[24px] font-bold text-black font-poppins tracking-wide mb-1">
                                            {product.id ? `SKU-${product.id}` : ''}
                                        </p>

                                        <h1 className="text-[18px] md:text-[24px] font-medium text-black font-poppins tracking-wide mb-1">
                                            {product.title}
                                        </h1>

                                        
                                        <div className="flex items-center gap-2 mb-3">
                                            <Stars count={product.rating.rate} />
                                            <span className="text-[15px] text-black font-bold font-poppins">
                                                {product.rating.rate} <span className="text-[15px] text-gray-500 font-poppins font-semibold">({product.rating.count})</span>
                                            </span>
                                        </div>

   
                                        <div className="border-t border-[#D9D9D9] mb-3" />

                                        <p className="text-[13px] text-black mb-4 font-poppins">
                                            Category:{' '}
                                            <span className="text-black font-bold font-poppins  capitalize">
                                                {product.category}
                                            </span>
                                        </p>

                                        <div className="flex items-center gap-3 mb-6">
                                            <span className="font-bold text-black text-[36px]">
                                                ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                            </span>
                                            <span className="bg-[#008000] text-white text-[11px] font-semibold px-2 py-0.5 rounded">
                                                {discountPercent}% off
                                            </span>
                                            <div className="flex items-center border border-gray-300 rounded-md w-[81px] h-[36px] overflow-hidden">
                                                <button
                                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                                    className="flex-1 flex justify-center items-center text-gray-500 hover:bg-gray-100 transition-colors"
                                                >
                                                    <FiMinus size={13} />
                                                </button>

                                                <span className="flex-1 flex justify-center items-center text-[13px] font-semibold text-black font-poppins border-x border-gray-300">
                                                    {quantity}
                                                </span>

                                                <button
                                                    onClick={() => setQuantity((q) => q + 1)}
                                                    className="flex-1 flex justify-center items-center text-gray-500 hover:bg-gray-100 transition-colors"
                                                >
                                                    <FiPlus size={13} />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 flex-wrap">

                                            {/* Add to Cart */}
                                            <Link
                                                href={`#`}
                                                className="flex items-center gap-2 h-[40px] w-[177px] justify-center cursor-pointer bg-[#165DBA] hover:bg-[#165DBA]  text-white text-[15px] md:text-[18px] font-medium font-poppins px-4 p-1 rounded whitespace-nowrap"
                                            >
                                                Add to Cart
                                            </Link>

                                            <button
                                                onClick={() => setWishlisted(!wishlisted)}
                                                className="p-2.5 border border-gray-300 rounded-md hover:border-red-400 hover:text-red-500 transition-colors"
                                            >
                                                {wishlisted ? (
                                                    <FaHeart className="text-red-500" size={15} />
                                                ) : (
                                                    <FaRegHeart className="text-gray-400" size={15} />
                                                )}
                                            </button>

                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>


                        <div className="relative">

    
                            <div className="relative z-10">
                                <FiSearch
                                    size={17}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="text"
                                    placeholder="Search"
                                    value={searchInput}
                                    onChange={(e) => {
                                        setSearchInput(e.target.value)
                                        if (e.target.value.trim()) setSearchLoading(true)
                                    }}
                                    className="w-full border border-[#165DBA] rounded-full pl-11 pr-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition bg-white"
                                />
                                {searchLoading && (
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-gray-400">
                                        <FiLoader size={15} />
                                    </span>
                                )}
                            </div>

   
                            {(searchResults.length > 0 || (debouncedSearch.trim() && !searchLoading)) && (
                                <div className="border border-[#165DBA] rounded-2xl pt-10 pb-4 px-5 max-w-[300px] sm:max-w-[500px] lg:max-w-[1100px] mx-auto -mt-6 bg-white">


                                    <h2 className="text-[26px] font-semibold font-poppins text-gray-900 mb-2">Products</h2>


                                    {debouncedSearch.trim() && !searchLoading && searchResults.length === 0 && (
                                        <p className="text-sm text-gray-400 py-2">
                                            No products found for {debouncedSearch}.
                                        </p>
                                    )}


                                    <div className="flex flex-col">
                                        {searchResults.map((p: any, index: number) => (
                                            <div
                                                key={p.id}
                                                onClick={() => router.push(`/products/${p.id}`)}
                                                className={`flex items-center gap-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors rounded-md px-1 ${index !== searchResults.length - 1 ? 'border-b border-gray-100' : ''
                                                    }`}
                                            >
                
                                                <div className="w-[40px] h-[30px] flex-shrink-0 flex items-center justify-center border border-gray-300 rounded-md p-1">
                                                    <img
                                                        src={p.image}
                                                        alt={p.title}
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>

                                                <p className="text-[15px] text-black line-clamp-1 font-medium leading-snug">
                                                    {p.title}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                </div>
                            )}

                        </div>

                    </div>
                </Container>
            </div>
            <Footer />
        </>
    );
}