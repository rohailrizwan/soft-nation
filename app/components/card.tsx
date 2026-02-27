import Link from "next/link";
import { FaStar} from "react-icons/fa";


export interface ProductCardProps {
    image: string;
    sku: string;
    title: string;
    rating: number;
    reviewCount: number;
    price: number;
    discountPercent: number;
    id?:any;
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

export default function ProductCard({
    image,
    sku,
    title,
    rating,
    reviewCount,
    price,
    discountPercent,
    id,
}: ProductCardProps) {
    return (
        <div className="w-full border border-[#CCCCCC]  md:h-[181px]  bg-white  flex flex-col md:flex-row items-center md:justify-between md:gap-4 px-4 md:px-10 py-5 md:py-2">


            <div className="flex items-center justify-center w-[205px] h-[95px] mb-3 md:mb-0">
                <img src={image} alt={sku} className="w-full h-full object-contain" />
            </div>

            <div className="flex-1 min-w-0 px-5 pt-3 pb-2 md:px-0 md:py-0 text-center md:text-left">
                <h3 className="font-bold  font-poppins text-black text-[20px]">{sku}</h3>
                <p className="text-[16px] font-medium font-poppins">{title}</p>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
                    <Stars count={rating} />
                    <span className="text-[16px] text-black font-poppins">{rating} ({reviewCount})</span>
                </div>
            </div>


            <div className="flex items-center justify-between gap-3 px-0 py-4  md:border-none md:p-0 md:flex-col md:items-end md:flex-shrink-0">

                <div className="flex items-center gap-2">
                    <span className="text-[26px]  text-black font-bold  font-poppins">
                        ${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                    <span className="bg-[#008000] text-[12px] font-poppins text-white text-[10px]  px-1.5 py-1 rounded font-medium">
                        {discountPercent}% off
                    </span>
                </div>

                <Link
                    href={`/product/${id}`}
                    className="flex items-center gap-2 cursor-pointer bg-[#165DBA] hover:bg-[#165DBA]  text-white text-[15px] md:text-[18px] font-medium font-poppins px-4 py-2 rounded whitespace-nowrap"
                >
                    Add to Cart
                </Link>
            </div>

        </div>
    );
}

