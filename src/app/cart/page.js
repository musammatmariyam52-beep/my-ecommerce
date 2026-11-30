"use client";
import { useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQuantity } from "@/redux/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + Math.round(item.price) * (item.quantity || 1), 0);
  const total = Math.max(0, subtotal - discount);

  const handleCoupon = (e) => {
    e.preventDefault();
    setDiscount(coupon.trim().toUpperCase() === "SAVE10" ? Math.round(subtotal * 0.1) : 0);
  };

  return (
    <main className="mx-auto max-w-[1170px] px-4 py-16">
      <p className="mb-12 text-sm text-black/50">
        <Link href="/">Home</Link> / <span className="text-black">Cart</span>
      </p>

      {/* Header */}
      <div className="hidden grid-cols-4 rounded px-8 py-5 font-medium shadow-sm md:grid">
        <span>Product</span>
        <span className="text-center">Price</span>
        <span className="text-center">Quantity</span>
        <span className="text-right">Subtotal</span>
      </div>

      {/* Items */}
      <div className="mt-6 space-y-6">
        {cartItems.length === 0 ? (
          <p className="py-16 text-center text-gray-500">Your cart is empty.</p>
        ) : (
          cartItems.map((item) => {
            const price = Math.round(item.price);
            const qty = item.quantity || 1;
            return (
              <div key={item.id} className="grid grid-cols-1 items-center gap-4 rounded px-8 py-5 shadow-sm md:grid-cols-4">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 flex-shrink-0">
                    <button onClick={() => dispatch(removeFromCart(item.id))} className="absolute -left-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#DB4444] text-xs text-white cursor-pointer">×</button>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain" />
                  </div>
                  <span className="truncate font-medium">{item.title}</span>
                </div>

                <div className="md:text-center">${price}</div>

                <div className="flex md:justify-center">
                  <div className="flex h-11 w-[72px] items-center justify-between rounded border border-black/40 px-3">
                    <span>{String(qty).padStart(2, "0")}</span>
                    <div className="flex flex-col text-[10px] leading-none">
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: qty + 1 }))} className="cursor-pointer">▲</button>
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: qty - 1 }))} className="mt-1 cursor-pointer">▼</button>
                    </div>
                  </div>
                </div>

                <div className="font-medium md:text-right">${price * qty}</div>
              </div>
            );
          })
        )}
      </div>

      {/* Buttons */}
      <div className="mt-6 flex flex-wrap justify-between gap-4">
        <Link href="/shop" className="rounded border border-black/40 px-10 py-3.5 font-medium hover:bg-[#DB4444] hover:text-white transition">Return To Shop</Link>
        <button onClick={() => alert("Cart Updated!")} className="rounded border border-black/40 px-10 py-3.5 font-medium hover:bg-[#DB4444] hover:text-white transition cursor-pointer">Update Cart</button>
      </div>

      {/* Bottom Coupon & Total */}
      <div className="mt-20 flex flex-col justify-between gap-8 lg:flex-row">
        <form onSubmit={handleCoupon} className="flex flex-wrap gap-4">
          <input type="text" placeholder="Coupon Code (SAVE10)" value={coupon} onChange={(e) => setCoupon(e.target.value)} className="h-14 w-[280px] rounded border border-black px-5 outline-none" />
          <button type="submit" className="h-14 rounded bg-[#DB4444] px-10 font-medium text-white hover:bg-[#c23a3a] cursor-pointer">Apply Coupon</button>
        </form>

        <div className="w-full rounded border-[1.5px] border-black p-8 sm:w-[470px]">
          <h3 className="text-xl font-medium">Cart Total</h3>
          <div className="mt-6 space-y-4">
            <div className="flex justify-between border-b border-black/20 pb-3"><span>Subtotal:</span><span>${subtotal}</span></div>
            {discount > 0 && <div className="flex justify-between border-b border-black/20 pb-3 text-[#DB4444]"><span>Discount:</span><span>-${discount}</span></div>}
            <div className="flex justify-between border-b border-black/20 pb-3"><span>Shipping:</span><span>Free</span></div>
            <div className="flex justify-between font-medium"><span>Total:</span><span>${total}</span></div>
          </div>
          <div className="mt-6 text-center">
            <Link href="/checkout" className="inline-block rounded bg-[#DB4444] px-10 py-4 font-medium text-white hover:bg-[#c23a3a]">Proceed to checkout</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
