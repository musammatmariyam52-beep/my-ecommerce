'use client';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
// ⚠️ আপনার প্রজেক্টের ফোল্ডার অনুযায়ী নিচের ২টি ইম্পোর্ট পাথ ঠিক করে নেবেন
import { addToCart } from '@/redux/cartSlice'; 
import { toggleWishlist } from '@/redux/wishlistSlice'; 

export default function ProductInfo({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('M');

  const dispatch = useDispatch();
  const router = useRouter();

  // Wishlist-এ এই প্রোডাক্টটি আগে থেকেই আছে কিনা তা চেক করা
  const wishlistItems = useSelector((state) => state.wishlist?.items || []);
  const isWishlisted = wishlistItems.some((item) => item.id === product?.id);

  // ১. Buy Now বাটনের ফাংশন
  const handleBuyNow = () => {
    if (!product) return;

    // সিলেক্ট করা quantity এবং size সহ কার্টে পাঠানো হচ্ছে
    dispatch(
      addToCart({
        ...product,
        quantity: quantity,
        selectedSize: size,
      })
    );

    // কার্ট পেজে রিডাইরেক্ট করবে (চাইলে '/checkout' দিতে পারেন)
    router.push('/cart');
  };

  // ২. Wishlist (♡) বাটনের ফাংশন
  const handleWishlist = () => {
    if (!product) return;
    dispatch(toggleWishlist(product));
  };

  return (
    <div className="lg:col-span-5 lg:pl-4">
      <h1 className="text-2xl font-semibold mb-2">{product.title}</h1>
      
      <div className="flex items-center gap-3 text-sm mb-3">
        <span className="text-yellow-400">{'★'.repeat(Math.round(product.rating || 4))}</span>
        <span className="text-gray-500">({product.stock} in stock)</span>
      </div>

      <p className="text-2xl mb-4">${product.price.toFixed(2)}</p>
      <p className="text-sm text-gray-600 pb-5 border-b mb-5">{product.description}</p>

      {/* Size */}
      <div className="flex items-center gap-4 mb-6">
        <span className="text-lg">Size:</span>
        <div className="flex gap-2">
          {['XS', 'S', 'M', 'L', 'XL'].map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`w-8 h-8 rounded text-xs border cursor-pointer transition ${
                size === s ? 'bg-[#DB4444] text-white border-[#DB4444]' : 'border-gray-400 hover:border-black'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity & Buy Now */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex border border-gray-400 rounded">
          <button 
            onClick={() => setQuantity(q => (q > 1 ? q - 1 : 1))} 
            className="w-10 h-11 text-xl cursor-pointer hover:bg-gray-100"
          >
            -
          </button>
          <span className="w-12 flex items-center justify-center font-medium">{quantity}</span>
          <button 
            onClick={() => setQuantity(q => (q < product.stock ? q + 1 : q))} 
            className="w-10 h-11 text-xl bg-[#DB4444] text-white cursor-pointer hover:bg-[#c03939]"
          >
            +
          </button>
        </div>

        {/* Active Buy Now Button */}
        <button 
          onClick={handleBuyNow}
          className="flex-1 h-11 bg-[#DB4444] hover:bg-[#c03939] transition text-white rounded font-medium cursor-pointer"
        >
          Buy Now
        </button>

        {/* Active Wishlist Button */}
        <button 
          onClick={handleWishlist}
          className={`w-11 h-11 border rounded text-xl flex items-center justify-center transition cursor-pointer ${
            isWishlisted 
              ? 'bg-[#DB4444] text-white border-[#DB4444]' 
              : 'border-gray-400 hover:border-black'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>
      </div>

      {/* Delivery Info */}
      <div className="border border-gray-400 rounded divide-y divide-gray-400 text-sm">
        <div className="p-3">🚚 <strong>Free Delivery</strong> - Enter postal code</div>
        <div className="p-3">🔄 <strong>Return Delivery</strong> - Free 30 Days Returns</div>
      </div>
    </div>
  );
}
