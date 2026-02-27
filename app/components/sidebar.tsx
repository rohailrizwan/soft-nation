"use client";

import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiChevronUp, FiChevronDown } from "react-icons/fi";
import { fetchCategories, Product } from "../api/api";


export interface FilterState {
    categories: string[];
    priceRanges: string[];
    ratings: number[];
}

interface SidebarProps {
    products: Product[];
    filters: FilterState;
    onChange: (filters: FilterState) => void;
}

function buildPriceRange(items: Product[]) {
    if (!items.length) return [];

    const allPrices = items.map((item) => item.price).sort((a, b) => a - b);
    const lowestPrice = Math.floor(allPrices[0]);
    const highestPrice = Math.ceil(allPrices[allPrices?.length - 1]);

    function niceRound(value: number) {
        if (value <= 50) return Math.ceil(value / 5) * 5;
        if (value <= 200) return Math.ceil(value / 10) * 10;
        if (value <= 1000) return Math.ceil(value / 50) * 50;
        return Math.ceil(value / 100) * 100;
    }

    const startPrice = niceRound(allPrices[Math.floor(allPrices.length * 0.25)]);
    const midPrice = niceRound(allPrices[Math.floor(allPrices.length * 0.5)]);
    const finalPrice = niceRound(allPrices[Math.floor(allPrices.length * 0.75)]);

    const breakpoints = Array.from(
        new Set([lowestPrice, startPrice, midPrice, finalPrice, highestPrice])
    ).sort((a, b) => a - b);

    const priceBuckets: { label: string; key: string; count: number }[] = [];

    for (let idx = 0; idx < breakpoints.length - 1; idx++) {
        const start = breakpoints[idx];
        const end = breakpoints[idx + 1];
        if (start === end) continue;

        const isLastBucket = idx === breakpoints.length - 2;
        const key = `${start}-${end}`;

        const count = items.filter((item) =>
            isLastBucket ? item.price >= start && item.price <= end : item.price >= start && item.price < end
        ).length;

        const formatPrice = (n: number) => `$${n % 1 === 0 ? n : n.toFixed(2)}`;
        priceBuckets.push({ label: `${formatPrice(start)}-${formatPrice(end)}`, key, count });
    }

    return priceBuckets;
}


function SkeletonLines({ count }: { count: number }) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-gray-200 rounded animate-pulse flex-shrink-0" />
                    <div className="h-4 bg-gray-200 rounded animate-pulse" style={{ width: `${55 + (i % 3) * 15}%` }} />
                </div>
            ))}
        </>
    );
}

function Checkbox({
    checked,
    onChange,
    children,
}: {
    checked: boolean;
    onChange: () => void;
    children: React.ReactNode;
}) {
    return (
        <label className="flex items-center gap-3 cursor-pointer group py-1" onClick={onChange}>
            <span
                className={`w-5 h-5 flex-shrink-0 border-2 rounded-sm flex items-center justify-center transition-colors
          ${checked
                        ? "bg-[#165DBA] border-[#165DBA]"
                        : "bg-white border-gray-300 group-hover:border-gray-500"
                    }`}
            >
                {checked && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )}
            </span>
            <span className="text-[14px] font-poppins font-light select-none leading-tight">
                {children}
            </span>
        </label>
    );
}


function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
    const [open, setOpen] = useState(true);
    return (
        <div className="border-b border-[#CCCCCC] pb-5 mb-5 last:border-none last:mb-0 last:pb-0">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center justify-between w-full text-[16px] font-medium text-black font-poppins mb-4"
            >
                {title}
                {open ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
            </button>
            {open && <div className="space-y-1">{children}</div>}
        </div>
    );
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


const INITIAL_SHOW = 3;

export default function Sidebar({ products, filters, onChange }: SidebarProps) {
    const [categories, setCategories] = useState<string[]>([]);
    const [loadingCats, setLoadingCats] = useState(true);
    const [errorCats, setErrorCats] = useState(false);
    const [showAllPrice, setShowAllPrice] = useState(false);
    const [showAllRating, setShowAllRating] = useState(false);


    useEffect(() => {
        setLoadingCats(true);
        setErrorCats(false);
        fetchCategories()
            .then(setCategories)
            .catch(() => setErrorCats(true))
            .finally(() => setLoadingCats(false));
    }, []);

    const price_range = buildPriceRange(products);
    const visibleBuckets = showAllPrice ? price_range : price_range.slice(0, INITIAL_SHOW);

    const availableRatings = Array.from(
        new Set(products.map((p) => Math.floor(p.rating.rate)))
    ).sort((a, b) => b - a);
    const visibleRatings = showAllRating ? availableRatings : availableRatings.slice(0, INITIAL_SHOW);

    function toggleCategory(cat: string) {
        const next = filters.categories.includes(cat)
            ? filters.categories.filter((c) => c !== cat)
            : [...filters.categories, cat];
        onChange({ ...filters, categories: next });
    }

    function togglePrice(key: string) {
        const next = filters.priceRanges.includes(key)
            ? filters.priceRanges.filter((k) => k !== key)
            : [...filters.priceRanges, key];
        onChange({ ...filters, priceRanges: next });
    }

    function toggleRating(r: number) {
        const next = filters.ratings.includes(r)
            ? filters.ratings.filter((x) => x !== r)
            : [...filters.ratings, r];
        onChange({ ...filters, ratings: next });
    }

    return (
        <aside className="w-60 flex-shrink-0">
            <div className="bg-white sticky top-6">

                <h2 className="font-medium text-[30px] hidden md:block font-poppins">Filter</h2>

                <FilterSection title="Category">
                    {loadingCats ? (
                        <SkeletonLines count={4} />
                    ) : errorCats ? (
                        <p className="text-xs text-red-400">Failed to load.</p>
                    ) : (
                        categories.map((cat) => (
                            <Checkbox
                                key={cat}
                                checked={filters.categories.includes(cat)}
                                onChange={() => toggleCategory(cat)}
                            >
                                <span className="capitalize ">{cat}</span>
                            </Checkbox>
                        ))
                    )}
                </FilterSection>


                <FilterSection title="Price">
                    {products.length === 0 ? (
                        <SkeletonLines count={3} />
                    ) : (
                        <>
                            {visibleBuckets.map((b) => (
                                <Checkbox
                                    key={b.key}
                                    checked={filters.priceRanges.includes(b.key)}
                                    onChange={() => togglePrice(b.key)}
                                >
                                    {b.label}{" "}
                                    <span className="text-gray-400">({b.count})</span>
                                </Checkbox>
                            ))}
                            {price_range.length > INITIAL_SHOW && (
                                <button
                                    onClick={() => setShowAllPrice(!showAllPrice)}
                                    className="text-sm text-[#165DBA] hover:underline mt-2 block"
                                >
                                    {showAllPrice ? "See less" : "See more"}
                                </button>
                            )}
                        </>
                    )}
                </FilterSection>

                <FilterSection title="Rating">
                    {products.length === 0 ? (
                        <SkeletonLines count={3} />
                    ) : (
                        <>
                            {visibleRatings.map((r) => (
                                <Checkbox
                                    key={r}
                                    checked={filters.ratings.includes(r)}
                                    onChange={() => toggleRating(r)}
                                >
                                    <Stars count={r} />
                                </Checkbox>
                            ))}
                            {availableRatings.length > INITIAL_SHOW && (
                                <button
                                    onClick={() => setShowAllRating(!showAllRating)}
                                    className="text-sm text-[#165DBA] hover:underline mt-2 block"
                                >
                                    {showAllRating ? "See less" : "See more"}
                                </button>
                            )}
                        </>
                    )}
                </FilterSection>

            </div>
        </aside>
    );
}