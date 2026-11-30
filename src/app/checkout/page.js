"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

export default function CheckoutPage() {
  const router = useRouter();
  const cartItems = useSelector((state) => state.cart.items);

  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + Math.round(item.price) * (item.quantity || 1), 0);
  const total = Math.max(0, subtotal - discount);

  const handleCoupon = () => {
    setDiscount(coupon.trim().toUpperCase() === "SAVE10" ? Math.round(subtotal * 0.1) : 0);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    alert("🎉 Order Placed Successfully! Thank you for shopping.");
    router.push("/");
  };

  const fields = [
    { label: "First Name", required: true, type: "text" },
    { label: "Company Name", required: false, type: "text" },
    { label: "Street Address", required: true, type: "text" },
    { label: "Apartment, floor, etc. (optional)", required: false, type: "text" },
    { label: "Town/City", required: true, type: "text" },
    { label: "Phone Number", required: true, type: "tel" },
    { label: "Email Address", required: true, type: "email" },
  ];

  return (
    <main className="mx-auto max-w-[1170px] px-4 py-16">
      {/* Breadcrumb */}
      <p className="mb-12 text-sm text-black/50">
        <Link href="/">Home</Link> / <Link href="/cart">View Cart</Link> / <span className="text-black">CheckOut</span>
      </p>

      <h1 className="mb-10 text-3xl font-medium tracking-wide">Billing Details</h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* বাম পাশ: Billing Form */}
        <div className="space-y-6 lg:col-span-6">
          {fields.map((field) => (
            <div key={field.label}>
              <label className="mb-2 block text-sm text-black/50">
                {field.label}
                {field.required && <span className="text-[#DB4444]">*</span>}
              </label>
              <input
                type={field.type}
                required={field.required}
                className="h-12 w-full rounded bg-[#F5F5F5] px-4 outline-none focus:ring-1 focus:ring-[#DB4444]"
              />
            </div>
          ))}

          <label className="flex cursor-pointer items-center gap-3 pt-2 text-sm">
            <input type="checkbox" defaultChecked className="h-5 w-5 accent-[#DB4444]" />
            <span>Save this information for faster check-out next time</span>
          </label>
        </div>

        {/* ডান পাশ: Order Summary & Payment */}
        <div className="space-y-6 lg:col-span-6 lg:pl-10">
          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-base">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.thumbnail} alt={item.title} className="h-12 w-12 object-contain" />
                  <span className="max-w-[200px] truncate">{item.title}</span>
                </div>
                <span>${Math.round(item.price) * (item.quantity || 1)}</span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-4 pt-2">
            <div className="flex justify-between border-b border-black/20 pb-3"><span>Subtotal:</span><span>${subtotal}</span></div>
            {discount > 0 && <div className="flex justify-between border-b border-black/20 pb-3 text-[#DB4444]"><span>Discount:</span><span>-${discount}</span></div>}
            <div className="flex justify-between border-b border-black/20 pb-3"><span>Shipping:</span><span>Free</span></div>
            <div className="flex justify-between font-medium"><span>Total:</span><span>${total}</span></div>
          </div>

          {/* Payment Options */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-3">
                <input type="radio" name="payment" checked={payment === "bank"} onChange={() => setPayment("bank")} className="h-5 w-5 accent-black" />
                <span>Bank</span>
              </label>
              <div className="flex gap-2 text-xs font-bold text-gray-600">
                <span className="rounded border px-2 py-0.5">bKash</span>
                <span className="rounded border px-2 py-0.5 text-blue-700">VISA</span>
                <span className="rounded border px-2 py-0.5 text-red-600">Mastercard</span>
                <span className="rounded border px-2 py-0.5 text-orange-600">Nagad</span>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3">
              <input type="radio" name="payment" checked={payment === "cod"} onChange={() => setPayment("cod")} className="h-5 w-5 accent-black" />
              <span>Cash on delivery</span>
            </label>
          </div>

          {/* Coupon */}
          <div className="flex flex-wrap gap-4 pt-2">
            <input
              type="text"
              placeholder="Coupon Code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="h-14 flex-1 rounded border border-black px-5 outline-none"
            />
            <button type="button" onClick={handleCoupon} className="h-14 rounded bg-[#DB4444] px-8 font-medium text-white hover:bg-[#c23a3a] cursor-pointer">
              Apply Coupon
            </button>
          </div>

          {/* Place Order Button */}
          <button type="submit" className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c23a3a] cursor-pointer">
            Place Order
          </button>
        </div>
      </form>
    </main>
  );
}
