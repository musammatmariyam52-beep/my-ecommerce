import { Suspense } from "react";
import Link from "next/link";
import ShopSidebar from "@/components/shop/ShopSidebar";
import ProductsSection from "@/components/shop/ProductsSection";

export const metadata = {
  title: "Shop | Exclusive",
};

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-[1170px] px-4 pb-24 pt-16 md:pt-20">
      {/* Breadcrumb */}
      <p className="text-sm">
        <Link href="/" className="text-black/50 hover:text-black">
          home
        </Link>
        <span className="mx-3 text-black/50">/</span>
        <span>shop</span>
      </p>

      <div className="mt-16 grid gap-10 lg:grid-cols-[250px_1fr]">
        <ShopSidebar />
        {/* FIX: useSearchParams in ProductsSection requires a Suspense boundary for prerendering. */}
        <Suspense fallback={<p role="status">Loading products...</p>}>
          <ProductsSection />
        </Suspense>
      </div>
    </main>
  );
}