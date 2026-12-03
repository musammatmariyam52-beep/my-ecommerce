"use client";
import Image from "next/image";
import Link from "next/link"; // ✅ ১. Link ইম্পোর্ট করা হয়েছে
import { useDispatch, useSelector } from "react-redux"; // 🔴 REDUX
import { addToCart } from "@/redux/cartSlice"; // 🔴 REDUX
import { toggleWishlist } from "@/redux/wishlistSlice"; // 🔴 REDUX
import Stars from "./Stars";

export default function ProductCard({ product, className = "" }) {
  const dispatch = useDispatch(); // 🔴 REDUX

  const isWishlisted = useSelector((state) =>
    state.wishlist.items.some((item) => item.id === product.id)
  );

  const discount = Math.round(product.discountPercentage);
  const salePrice = product.price * (1 - product.discountPercentage / 100);

  return (
    <div className={`w-[270px] ${className}`}>
      <div className="group relative flex h-[250px] w-[270px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
        {/* Discount badge */}
        <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">
          -{discount}%
        </span>

        {/* Icons */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          {/* 🔴 REDUX: heart button */}
          <button
            onClick={() => dispatch(toggleWishlist(product))}
            aria-label="Add to wishlist"
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white hover:bg-gray-100"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={isWishlisted ? "#DB4444" : "none"}
              stroke={isWishlisted ? "#DB4444" : "currentColor"}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
          </button>

          {/* ✅ ২. button-এর বদলে Link ব্যবহার করা হয়েছে */}
          <Link
            href={`/product/${product.id}`}
            aria-label="Quick view"
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white hover:bg-gray-100"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </Link>
        </div>

        {/* Product image */}
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={190}
          height={180}
          className="h-[180px] w-[190px] object-contain"
        />

        {/* 🔴 REDUX: Add To Cart */}
        <button
          onClick={() => dispatch(addToCart(product))}
          className="absolute bottom-0 left-0 w-full translate-y-full bg-black py-2 text-base font-medium text-white transition-transform duration-300 group-hover:translate-y-0"
        >
          Add To Cart
        </button>
      </div>

      {/* Info */}
      <div className="mt-4 space-y-2">
        {/* ✅ ৩. টাইটেলে ক্লিক করলেও ডিটেইলস পেজে যাবে */}
        <Link href={`/product/${product.id}`}>
          <h3 className="truncate text-base font-medium hover:text-[#DB4444]">
            {product.title}
          </h3>
        </Link>

        <div className="flex gap-3 text-base font-medium">
          <span className="text-[#DB4444]">${salePrice.toFixed(0)}</span>
          <span className="text-black/50 line-through">
            ${Math.round(product.price)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-sm font-semibold text-black/50">
            ({product.reviews?.length ?? 0})
          </span>
        </div>
      </div>
    </div>
  );
}
