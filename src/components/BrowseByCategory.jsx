"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { setCategory } from '@/redux/shopSlice';
import { 
  Smartphone, Monitor, Watch, Camera, Headphones, Gamepad2, 
  Shirt, Footprints, Glasses, ArrowLeft, ArrowRight 
} from 'lucide-react';

// ৬টির বেশি ক্যাটাগরি রাখা হয়েছে যাতে অ্যারো বাটনে ক্লিক করলে স্লাইড হয়
const categories = [
  { id: 1, name: 'Phones', slug: 'smartphones', icon: <Smartphone size={36} strokeWidth={1.5} /> },
  { id: 2, name: 'Computers', slug: 'laptops', icon: <Monitor size={36} strokeWidth={1.5} /> },
  { id: 3, name: 'SmartWatch', slug: 'mens-watches', icon: <Watch size={36} strokeWidth={1.5} /> },
  { id: 4, name: 'Camera', slug: 'mobile-accessories', icon: <Camera size={36} strokeWidth={1.5} /> },
  { id: 5, name: 'HeadPhones', slug: 'mobile-accessories', icon: <Headphones size={36} strokeWidth={1.5} /> },
  { id: 6, name: 'Gaming', slug: 'tablets', icon: <Gamepad2 size={36} strokeWidth={1.5} /> },
  { id: 7, name: 'Mens Shirts', slug: 'mens-shirts', icon: <Shirt size={36} strokeWidth={1.5} /> },
  { id: 8, name: 'Shoes', slug: 'mens-shoes', icon: <Footprints size={36} strokeWidth={1.5} /> },
  { id: 9, name: 'Sunglasses', slug: 'sunglasses', icon: <Glasses size={36} strokeWidth={1.5} /> },
];

export default function BrowseByCategory() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { selectedCategory } = useSelector((state) => state.shop);

  // স্লাইডার কন্ট্রোল করার স্টেট
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 6; // একসাথে কয়টি কার্ড দেখাবে

  const handleCategoryClick = (slug) => {
    dispatch(setCategory(slug));
    router.push(`/shop?category=${slug}`);
  };

  // বামের অ্যারো (Prev)
  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  // ডানের অ্যারো (Next)
  const handleNext = () => {
    setStartIndex((prev) => Math.min(prev + 1, categories.length - visibleCount));
  };

  const visibleCategories = categories.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 ">
      {/* উপরের ছোট লাল বার ও Categories লেখা */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-4 h-8 bg-[#DB4444] rounded-sm"></div>
        <span className="text-[#DB4444] font-semibold text-sm">Categories</span>
      </div>

      {/* টাইটেল এবং ডানপাশের সচল অ্যারো বাটন */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-black">
          Browse By Category
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            className="p-2.5 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            disabled={startIndex + visibleCount >= categories.length}
            className="p-2.5 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* ক্যাটাগরি কার্ড গ্রিড */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
        {visibleCategories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleCategoryClick(cat.slug)}
            className={`cursor-pointer border rounded-md h-36 flex flex-col items-center justify-center gap-3 transition-all duration-200 ${
              selectedCategory === cat.slug
                ? 'bg-[#DB4444] text-white border-[#DB4444] shadow-md'
                : 'bg-white text-black border-gray-300 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444]'
            }`}
          >
            <div>{cat.icon}</div>
            <span className="text-sm font-medium">{cat.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
