"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux"; // 🔴 REDUX
import { fetchProducts } from "@/redux/productsSlice"; // 🔴 REDUX
import ProductCard from "./product/ProductCard";

export default function BestSellingProducts() {
  const dispatch = useDispatch(); // 🔴 REDUX

  // 🔴 REDUX: FlashSales-er motoi store theke products neya hocche
  const { items: products, status, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  // Sobcheye beshi rating (Best Selling) onujayi sort kore sera 4ti neya holo
  const bestSellingProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      {/* Label */}
      <div className="flex items-center gap-4">
        <div className="h-10 w-5 rounded bg-[#DB4444]" />
        <p className="font-semibold text-[#DB4444]">This Month</p>
      </div>

      {/* Title + View All Button */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-6">
        <h2 className="text-3xl font-semibold tracking-wider md:text-4xl">
          Best Selling Products
        </h2>

        <Link
          href="/shop?sort=best-selling"
          className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c23a3a]"
        >
          View All
        </Link>
      </div>

      {/* Products Grid */}
      <div className="mt-10">
        {status === "loading" && <p>Loading best selling products...</p>}
        {status === "failed" && <p className="text-red-500">Error: {error}</p>}

        {status === "succeeded" && (
          <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
            {bestSellingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
