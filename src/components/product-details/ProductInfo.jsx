'use client';
import { useState } from 'react';

export default function ProductInfo({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('M');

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
              className={`w-8 h-8 rounded text-xs border ${
                size === s ? 'bg-[#DB4444] text-white border-[#DB4444]' : 'border-gray-400'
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
          <button onClick={() => setQuantity(q => (q > 1 ? q - 1 : 1))} className="w-10 h-11 text-xl">-</button>
          <span className="w-12 flex items-center justify-center font-medium">{quantity}</span>
          <button onClick={() => setQuantity(q => q + 1)} className="w-10 h-11 text-xl bg-[#DB4444] text-white">+</button>
        </div>
        <button className="flex-1 h-11 bg-[#DB4444] text-white rounded font-medium">Buy Now</button>
        <button className="w-11 h-11 border border-gray-400 rounded">♡</button>
      </div>

      {/* Delivery Info */}
      <div className="border border-gray-400 rounded divide-y divide-gray-400 text-sm">
        <div className="p-3">🚚 <strong>Free Delivery</strong> - Enter postal code</div>
        <div className="p-3">🔄 <strong>Return Delivery</strong> - Free 30 Days Returns</div>
      </div>
    </div>
  );
}
