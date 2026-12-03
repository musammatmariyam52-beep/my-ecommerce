"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchShopProducts, setCategory, setLimit, setPage } from "@/redux/shopSlice";
import ProductCard from "@/components/product/ProductCard";
import Pagination from "./Pagination";

const LIMIT_OPTIONS = [8, 16, 24];

/* Loading-er somoy dekhabe */
function SkeletonCard() {
  return (
    <div className="w-[270px] animate-pulse">
      <div className="h-[250px] w-[270px] rounded bg-[#F5F5F5]" />
      <div className="mt-4 h-4 w-3/4 rounded bg-[#F5F5F5]" />
      <div className="mt-3 h-4 w-1/3 rounded bg-[#F5F5F5]" />
    </div>
  );
}

export default function ProductsSection() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  const sortFromUrl = searchParams.get("sort");

  const { items, total, status, error, selectedCategory, page, limit } =
    useSelector((state) => state.shop);

  // Home page theke category ba best-selling click kore asle Redux-e set korbe
  useEffect(() => {
    if (categoryFromUrl) {
      dispatch(setCategory(categoryFromUrl));
    } else if (sortFromUrl === "best-selling") {
      dispatch(setCategory("all"));
    }
  }, [categoryFromUrl, sortFromUrl, dispatch]);

  // category, page ba limit bodlale abar API call
  useEffect(() => {
    dispatch(fetchShopProducts({ category: selectedCategory, page, limit }));
  }, [dispatch, selectedCategory, page, limit]);

  // View All (Best Selling) theke asle rating onujayi boro theke choto sajabe
  const displayedItems =
    sortFromUrl === "best-selling"
      ? [...items].sort((a, b) => b.rating - a.rating)
      : items;

  const totalPages = Math.ceil(total / limit);
  const isLoading = status === "idle" || status === "loading";

  const handlePageChange = (newPage) => {
    dispatch(setPage(newPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRetry = () => {
    dispatch(fetchShopProducts({ category: selectedCategory, page, limit }));
  };

  return (
    <section>
      {/* Top Bar: Best Selling badge + Show limit */}
      <div className="flex items-center justify-between text-base">
        <div>
          {sortFromUrl === "best-selling" && (
            <span className="rounded bg-[#DB4444]/10 px-3 py-1 text-sm font-medium text-[#DB4444]">
              Showing Best Selling (Top Rated) Products
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="limit">Show :</label>
          <select
            id="limit"
            value={limit}
            onChange={(e) => dispatch(setLimit(Number(e.target.value)))}
            className="cursor-pointer rounded border border-black/20 bg-white px-6 py-1.5 text-center outline-none focus:border-black"
          >
            {LIMIT_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products grid */}
      <div className="mt-8">
        {/* Loading */}
        {isLoading && (
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: limit }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Error */}
        {status === "failed" && (
          <div className="py-20 text-center">
            <p className="text-[#DB4444]">Error: {error}</p>
            <button
              onClick={handleRetry}
              className="mt-4 rounded bg-[#DB4444] px-8 py-3 text-white hover:bg-[#c23a3a]"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty */}
        {status === "succeeded" && displayedItems.length === 0 && (
          <p className="py-20 text-center text-black/50">No products found.</p>
        )}

        {/* Products */}
        {status === "succeeded" && displayedItems.length > 0 && (
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {displayedItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={handlePageChange}
      />
    </section>
  );
}
