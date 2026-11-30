'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function RelatedProducts({ category, currentId }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!category) return;

    fetch(`https://dummyjson.com/products/category/${encodeURIComponent(category)}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) =>
        setItems((data.products || []).filter((p) => p.id !== currentId))
      )
      .catch((err) => console.error('Related products failed:', err));
  }, [category, currentId]);

  return (
    <div>
      <h2 className="text-[#DB4444] font-semibold mb-6 border-l-8 border-[#DB4444] pl-3">
        Related Item
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <Link href={`/product/${item.id}`} key={item.id} className="group">
            <div className="bg-[#F5F5F5] rounded h-52 flex items-center justify-center p-4 mb-2 relative">
              <Image
                src={item.thumbnail}
                alt={item.title}
                width={150}
                height={150}
                className="max-h-36 object-contain group-hover:scale-105 transition"
              />
            </div>
            <h3 className="font-medium truncate">{item.title}</h3>
            <p className="text-[#DB4444] font-medium">${item.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}