"use client";
import AccountDropdown from "./AccountDropdown";
import Link from "next/link";
import { useSelector } from "react-redux"; // 🔴 REDUX

const iconProps = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

/* count 0 hole badge dekhabe na */
function Badge({ count }) {
  if (count === 0) return null;

  return (
    <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#DB4444] px-1 text-xs text-white">
      {count}
    </span>
  );
}

// showUser true hole user icon dekhabe, false hole dekhabe na
export default function NavIcons({ showUser = false }) {
  // 🔴 REDUX: wishlist, cart ar login kora user
  const wishlistCount = useSelector((state) => state.wishlist.items.length);
  const cartCount = useSelector((state) => state.cart.items.length);
  const user = useSelector((state) => state.auth?.user);

  return (
    <div className="flex items-center gap-3 sm:gap-5">
      {/* Wishlist */}
      <Link href="/wishlist" aria-label="Wishlist" className="relative">
        <svg {...iconProps}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
        <Badge count={wishlistCount} />
      </Link>

      {/* Cart */}
      <Link href="/cart" aria-label="Cart" className="relative">
        <svg {...iconProps}>
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
        </svg>
        <Badge count={cartCount} />
      </Link>

      {/* User icon: shudhu showUser true hole */}
      {(showUser || user) && <AccountDropdown />}
    </div>
  );
}