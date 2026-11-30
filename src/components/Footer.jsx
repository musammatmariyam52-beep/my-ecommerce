"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const supportInfo = [
  "111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.",
  "exclusive@gmail.com",
  "+88015-88888-9999",
];

const accountLinks = [
  { name: "My Account", href: "/account" },
  { name: "Login / Register", href: "/signup" },
  { name: "Cart", href: "/cart" },
  { name: "Wishlist", href: "/wishlist" },
  { name: "Shop", href: "/" },
];

const quickLinks = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms Of Use", href: "#" },
  { name: "FAQ", href: "#" },
  { name: "Contact", href: "/contact" },
];

/* Social icon wrapper */
function SocialIcon({ label, children }) {
  return (
    <a href="#" aria-label={label} className="hover:opacity-70">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </a>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    // pore ekhane API call korte paro
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="mt-20 bg-black text-white">
      <div className="mx-auto grid max-w-[1170px] gap-10 px-4 pb-16 pt-20 sm:grid-cols-2 lg:grid-cols-5">
        {/* Exclusive + Subscribe */}
        <div className="space-y-5">
          <h3 className="text-2xl font-bold tracking-wide">Exclusive</h3>
          <p className="text-xl font-medium">Subscribe</p>
          <p className="text-base">Get 10% off your first order</p>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-[217px] items-center rounded border border-white px-4 py-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-transparent text-base outline-none placeholder:text-white/40"
            />
            <button type="submit" aria-label="Subscribe">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>

        {/* Support */}
        <div className="space-y-5">
          <h3 className="text-xl font-medium">Support</h3>
          <ul className="space-y-4 text-base">
            {supportInfo.map((item) => (
              <li key={item} className="max-w-[175px]">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div className="space-y-5">
          <h3 className="text-xl font-medium">Account</h3>
          <ul className="space-y-4 text-base">
            {accountLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:opacity-70">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Link */}
        <div className="space-y-5">
          <h3 className="text-xl font-medium">Quick Link</h3>
          <ul className="space-y-4 text-base">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:opacity-70">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Download App */}
        <div className="space-y-5">
          <h3 className="text-xl font-medium">Download App</h3>
          <p className="text-xs font-medium text-white/70">
            Save $3 with App New User Only
          </p>

          <div className="flex items-center gap-2">
            <Image
              src="/Images/QrCode.png"
              alt="QR code"
              width={80}
              height={80}
              className="h-20 w-20"
            />
            <div className="flex flex-col gap-2">
              <a href="#">
                <Image
                  src="/Images/GooglePlay.png"
                  alt="Get it on Google Play"
                  width={105}
                  height={32}
                  className="h-8 w-[105px]"
                />
              </a>
              <a href="#">
                <Image
                  src="/Images/appStore.png"
                  alt="Download on the App Store"
                  width={105}
                  height={32}
                  className="h-8 w-[105px]"
                />
              </a>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-6 pt-2">
            <SocialIcon label="Facebook">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </SocialIcon>
            <SocialIcon label="Twitter">
              <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
            </SocialIcon>
            <SocialIcon label="Instagram">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </SocialIcon>
            <SocialIcon label="LinkedIn">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </SocialIcon>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20 py-4">
        <p className="flex items-center justify-center gap-2 text-base text-white/40">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M14.8 9.2a3.5 3.5 0 1 0 0 5.6" />
          </svg>
          Copyright Rimel 2022. All right reserved
        </p>
      </div>
    </footer>
  );
}