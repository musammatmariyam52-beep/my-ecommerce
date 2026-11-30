"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/authSlice";

export default function AccountDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();
  const dispatch = useDispatch();

  // মেনুর বাইরে কোথাও ক্লিক করলে ড্রপডাউন বন্ধ হয়ে যাবে
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setIsOpen(false);
    dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* User / Account Icon Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Account Menu"
        className={`flex h-8 w-8 items-center justify-center rounded-full transition cursor-pointer ${
          isOpen
            ? "bg-[#DB4444] text-white"
            : "text-black hover:bg-[#DB4444] hover:text-white"
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </button>

      {/* Dropdown Menu (প্রথম ছবির মতো হুবহু ডার্ক ব্লার ডিজাইন) */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-[225px] rounded-md bg-gradient-to-br from-[#2b242d]/95 via-[#1f1b24]/95 to-black/95 p-4 text-white shadow-xl backdrop-blur-md z-50">
          <ul className="space-y-3.5 text-sm font-normal">
            {/* 1. Manage My Account */}
            <li>
              <Link
                href="/account"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3.5 transition hover:text-[#DB4444]"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>Manage My Account</span>
              </Link>
            </li>

            {/* 2. My Order */}
            <li>
              <Link
                href="/orders"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3.5 transition hover:text-[#DB4444]"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span>My Order</span>
              </Link>
            </li>

            {/* 3. My Cancellations */}
            <li>
              <Link
                href="/cancellations"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3.5 transition hover:text-[#DB4444]"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                <span>My Cancellations</span>
              </Link>
            </li>

            {/* 4. My Reviews */}
            <li>
              <Link
                href="/reviews"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3.5 transition hover:text-[#DB4444]"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>My Reviews</span>
              </Link>
            </li>

            {/* 5. Logout */}
            <li>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3.5 text-left transition hover:text-[#DB4444] cursor-pointer"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
