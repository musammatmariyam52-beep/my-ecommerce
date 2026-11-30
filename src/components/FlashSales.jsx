"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux"; // 🔴 REDUX
import { fetchProducts } from "@/redux/productsSlice"; // 🔴 REDUX
import ProductCard from "./product/ProductCard";

/* ---------------- Countdown ---------------- */
function Countdown() {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    // 3 days 23 hours 19 minutes 56 seconds from now
    const target =
      Date.now() + ((3 * 24 + 23) * 60 * 60 + 19 * 60 + 56) * 1000;

    const tick = () => setTimeLeft(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.floor((timeLeft ?? 0) / 1000);
  const items = [
    { label: "Days", value: Math.floor(total / 86400) },
    { label: "Hours", value: Math.floor((total % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((total % 3600) / 60) },
    { label: "Seconds", value: total % 60 },
  ];

  return (
    <div className="flex items-end gap-4">
      {items.map((item, i) => (
        <div key={item.label} className="flex items-end gap-4">
          <div>
            <p className="text-xs font-medium">{item.label}</p>
            <p className="text-3xl font-bold leading-none md:text-[32px]">
              {String(item.value).padStart(2, "0")}
            </p>
          </div>
          {i < items.length - 1 && (
            <span className="pb-1 text-2xl font-bold text-[#DB4444]">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------------- Main Section ---------------- */
export default function FlashSales() {
  const sliderRef = useRef(null);
  const dispatch = useDispatch(); // 🔴 REDUX

  // 🔴 REDUX: products, loading, error shob store theke ashe
  const { items: products, status, error } = useSelector(
    (state) => state.products
  );

  // 🔴 REDUX: page load-e API call dispatch
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const scroll = (direction) => {
    sliderRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      {/* Label */}
      <div className="flex items-center gap-4">
        <div className="h-10 w-5 rounded bg-[#DB4444]" />
        <p className="font-semibold text-[#DB4444]">Today’s</p>
      </div>

      {/* Title + Countdown + Arrows */}
      <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-wrap items-end gap-8 md:gap-20">
          <h2 className="text-3xl font-semibold tracking-wider md:text-4xl">
            Flash Sales
          </h2>
          <Countdown />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => scroll(-1)}
            aria-label="Previous"
            className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="20" y1="12" x2="4" y2="12" />
              <polyline points="10 6 4 12 10 18" />
            </svg>
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Next"
            className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] hover:bg-gray-200"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="12" x2="20" y2="12" />
              <polyline points="14 6 20 12 14 18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Products */}
      <div className="mt-10">

        {/* 🔴 REDUX: status onujayi dekhabe */}
        {status === "loading" && <p>Loading products...</p>}
        {status === "failed" && <p className="text-red-500">Error: {error}</p>}

        {status === "succeeded" && (
          <div
            ref={sliderRef}
            className="flex gap-[30px] overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                className="min-w-[270px] flex-shrink-0"
              />
            ))}
          </div>
        )}
      </div>



      {/* View all: click korle /shop{product page} page-e jabe */}



      <div className="mt-12 flex justify-center">
        <Link
          href="/shop"
          className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c23a3a]"
        >
          View All Products
        </Link>
      </div>

      <hr className="mt-16 border-black/30" />
    </section>
  );
}