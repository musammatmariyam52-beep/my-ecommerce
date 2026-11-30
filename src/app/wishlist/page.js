"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "@/redux/wishlistSlice";
import { addToCart } from "@/redux/cartSlice";
import { fetchProducts } from "@/redux/productsSlice";
import ProductCard from "@/components/product/ProductCard";

export default function WishlistPage() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const { items: allProducts, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  const handleMoveAllToBag = () => {
    wishlistItems.forEach((product) => {
      dispatch(addToCart(product));
      dispatch(toggleWishlist(product));
    });
  };

  return (
    <main className="mx-auto max-w-[1170px] px-4 py-16">
      {/* ১. Wishlist Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-medium">Wishlist ({wishlistItems.length})</h1>
        {wishlistItems.length > 0 && (
          <button
            onClick={handleMoveAllToBag}
            className="rounded border border-black/40 px-10 py-3 font-medium hover:bg-[#DB4444] hover:text-white transition cursor-pointer"
          >
            Move All To Bag
          </button>
        )}
      </div>

      {/* ২. Wishlist Items */}
      <div className="mt-10">
        {wishlistItems.length === 0 ? (
          <p className="py-16 text-center text-gray-500">Your wishlist is empty.</p>
        ) : (
          <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
            {wishlistItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* ৩. Just For You Section */}
      <div className="mt-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-5 rounded bg-[#DB4444]" />
            <h2 className="text-xl font-medium">Just For You</h2>
          </div>
          <Link
            href="/shop"
            className="rounded border border-black/40 px-10 py-3 font-medium hover:bg-[#DB4444] hover:text-white transition"
          >
            See All
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {allProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
