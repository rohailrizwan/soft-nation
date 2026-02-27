"use client";

import { useEffect, useState, useMemo } from "react";
import {  FiX } from "react-icons/fi";
import { fetchProducts, Product } from "../api/api";
import Sidebar, { FilterState } from "../components/sidebar";
import Container from "../components/container";
import ProductCard from "../components/card";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import { IoIosArrowForward } from "react-icons/io";

function SkeletonCard() {
    return (
        <div className="flex items-center gap-4 w-full border border-gray-200 rounded-lg bg-white px-5 py-4">
            <div className="w-28 h-20 bg-gray-200 rounded animate-pulse flex-shrink-0" />
            <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded animate-pulse w-2/5" />
                <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4" />
                <div className="h-3 bg-gray-200 rounded animate-pulse w-1/3" />
            </div>
            <div className="flex-shrink-0 flex flex-col items-end gap-2">
                <div className="h-6 bg-gray-200 rounded animate-pulse w-24" />
                <div className="h-8 bg-gray-200 rounded animate-pulse w-28" />
            </div>
        </div>
    );
}

const PAGE_SIZE = 4;

export default function Practice() {
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    const [filters, setFilters] = useState<FilterState>({
        categories: [],
        priceRanges: [],
        ratings: [],
    });

    
    
    useEffect(() => {
        fetchProducts()
            .then(setAllProducts)
            .finally(() => setLoadingProducts(false));
    }, []);


    const filteredProducts = useMemo(() => {
        return allProducts.filter((p) => {
            const category_Match =
                filters.categories.length === 0 ||
                filters.categories.includes(p.category);

            const priceMatch =
                filters.priceRanges.length === 0 ||
                filters.priceRanges.some((range) => {
                    const [min, max] = range.split("-").map(Number);
                    return p.price >= min && p.price <= max;
                });

            const ratingMatch =
                filters.ratings.length === 0 ||
                filters.ratings.includes(Math.floor(p.rating.rate));

            return category_Match && priceMatch && ratingMatch;
        });
    }, [allProducts, filters]);

    const visibleProducts = filteredProducts.slice(0, visibleCount);
    const hasMore = visibleCount < filteredProducts.length;

    return (
        <>
        <Navbar/>
        <div className="min-h-screen bg-white py-10">
            <Container>
                <div>
                    <div className="flex items-center justify-between mb-4 lg:hidden">
                        <button
                            onClick={() => setDrawerOpen(true)}
                            className="flex items-center gap-2 text-black font-poppins font-medium text-[20px]"
                        >
                            Filter
                            <IoIosArrowForward className="text-black relative top-[1px]" size={16}/>
                        </button>
                    </div>

                    <div className="flex gap-6">

                        <div className="hidden lg:block">
                            <Sidebar
                                products={allProducts}
                                filters={filters}
                                onChange={setFilters}
                            />
                        </div>

                        <main className="flex-1 flex flex-col gap-3 min-w-0">
                            {loadingProducts ? (
                                Array.from({ length: PAGE_SIZE }).map((_, i) => (
                                    <SkeletonCard key={i} />
                                ))
                            ) : visibleProducts.length === 0 ? (
                                <div className="flex items-center justify-center py-20 text-gray-400 text-sm font-poppins font-semibold border border-dashed border-gray-300 rounded-lg bg-white">
                                    No products match your filters.
                                </div>
                            ) : (
                                visibleProducts.map((product) => (
                                    <ProductCard
                                        id={product.id}
                                        image={product.image}
                                        sku={product.title.slice(0, 20).toUpperCase()}
                                        title={product.title}
                                        rating={product.rating.rate}
                                        reviewCount={product.rating.count}
                                        price={product.price}
                                        discountPercent={Math.round(10 + (product.id % 20))}
                                    />
                                ))
                            )}

                            {/* Load More */}
                            {!loadingProducts && hasMore && (
                                <div className="flex justify-center mt-4">
                                    <button
                                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                                        className="border border-[#165DBA] cursor-pointer font-poppins font-medium rounded-md px-10 py-2 text-[18px]  text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                                    >
                                        Load More Results
                                    </button>
                                </div>
                            )}
                        </main>

                    </div>
                </div>

                {drawerOpen && (
                    <div
                        className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                        onClick={() => setDrawerOpen(false)}
                    />
                )}

                <div
                    className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${drawerOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                        <h2 className="text-black font-poppins font-medium text-[20px]">Filter</h2>
                        <button
                            onClick={() => setDrawerOpen(false)}
                            className="text-gray-500 hover:text-gray-900 transition-colors"
                        >
                            <FiX size={20} />
                        </button>
                    </div>
                    <div className="overflow-y-auto h-[calc(100%-60px)] p-4">
                        <Sidebar
                            products={allProducts}
                            filters={filters}
                            onChange={setFilters}
                        />
                    </div>
                </div>

            </Container>
        </div>

        <Footer/>
        </>
    );
}