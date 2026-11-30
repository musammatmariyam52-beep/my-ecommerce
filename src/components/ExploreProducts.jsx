"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux"; // 🔴 REDUX
import { fetchProducts } from "@/redux/productsSlice"; // 🔴 REDUX
import ProductCard from "./product/ProductCard";

export default function ExploreProducts() {
  const dispatch = useDispatch(); // 🔴 REDUX
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 8; // ডিজাইন অনুযায়ী ২ সারিতে ৪টি করে মোট ৮টি প্রোডাক্ট

  // 🔴 REDUX: store theke products neya hocche
  const { items: products, status, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  // বামের অ্যারো (Prev 8 products)
  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - itemsPerPage, 0));
  };

  // ডানের অ্যারো (Next 8 products)
  const handleNext = () => {
    setStartIndex((prev) =>
      prev + itemsPerPage < products.length ? prev + itemsPerPage : prev
    );
  };

  const visibleProducts = products.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      {/* Label */}
      <div className="flex items-center gap-4">
        <div className="h-10 w-5 rounded bg-[#DB4444]" />
        <p className="font-semibold text-[#DB4444]">Our Products</p>
      </div>

      {/* Title + Arrows */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-6">
        <h2 className="text-3xl font-semibold tracking-wider md:text-4xl">
          Explore Our Products
        </h2>

        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            aria-label="Previous"
            className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="20" y1="12" x2="4" y2="12" />
              <polyline points="10 6 4 12 10 18" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            disabled={startIndex + itemsPerPage >= products.length}
            aria-label="Next"
            className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" y1="12" x2="20" y2="12" />
              <polyline points="14 6 20 12 14 18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Products Grid (8 Products: 4 columns x 2 rows) */}
      <div className="mt-10">
        {status === "loading" && <p>Loading products...</p>}
        {status === "failed" && <p className="text-red-500">Error: {error}</p>}

        {status === "succeeded" && (
          <div className="grid grid-cols-1 gap-x-[30px] gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* View All Products Button */}
      <div className="mt-14 flex justify-center">
        <Link
          href="/shop"
          className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c23a3a] transition"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}
