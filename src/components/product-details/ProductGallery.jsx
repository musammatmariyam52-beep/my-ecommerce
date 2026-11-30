'use client';
import { useState } from 'react';

export default function ProductGallery({ images = [], thumbnail }) {
  const [selectedImage, setSelectedImage] = useState(thumbnail);

  const gallery = images.length >= 4 
    ? images.slice(0, 4) 
    : [thumbnail, ...images, thumbnail, thumbnail].slice(0, 4);

  return (
    <div className="lg:col-span-7 grid grid-cols-1 lg:grid-cols-7 gap-6">
      {/* বাম পাশের ৪টি থাম্বনেইল */}
      <div className="lg:col-span-2 flex lg:flex-col gap-4 order-2 lg:order-1">
        {gallery.map((img, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImage(img)}
            className={`bg-[#F5F5F5] rounded flex items-center justify-center p-3 h-28 cursor-pointer border-2 ${
              selectedImage === img ? 'border-[#DB4444]' : 'border-transparent'
            }`}
          >
            <img src={img} alt="thumb" className="max-h-full object-contain" />
          </div>
        ))}
      </div>

      {/* মাঝখানের বড় ছবি */}
      <div className="lg:col-span-5 bg-[#F5F5F5] rounded flex items-center justify-center p-8 h-[450px] order-1 lg:order-2">
        <img src={selectedImage} alt="Main" className="max-h-full object-contain" />
      </div>
    </div>
  );
}
