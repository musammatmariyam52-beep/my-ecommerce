'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import ProductGallery from '@/components/product-details/ProductGallery';
import ProductInfo from '@/components/product-details/ProductInfo';
import RelatedProducts from '@/components/product-details/RelatedProducts';

export default function ProductDetailsPage() {
  const { id } = useParams();

  const storeProduct = useSelector((state) =>
    state.products?.items?.find((item) => item.id === Number(id))
  );

  const [fetchedProduct, setFetchedProduct] = useState(null);

 useEffect(() => {
  if (!storeProduct && id) {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setFetchedProduct(data))
      .catch((err) => console.error('Product fetch failed:', err));
  }
}, [storeProduct, id]);

  const product = storeProduct || fetchedProduct;

  if (!product) return <div className="py-20 text-center">Loading...</div>;

  return (
    <div className="max-w-[1170px] mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        <ProductGallery images={product.images} thumbnail={product.thumbnail} />
        <ProductInfo product={product} />
      </div>

      <RelatedProducts category={product.category} />
    </div>
  );
}
