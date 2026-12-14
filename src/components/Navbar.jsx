"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, showUserIcon } from "@/config/navbar";
import SearchBar from "./navbar/SearchBar";
import NavIcons from "./navbar/NavIcons";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

   if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/30 bg-white">
      <nav className="mx-auto flex max-w-[1170px] items-center justify-between gap-3 px-4 py-4 lg:gap-6 lg:py-5">
        <Link href="/" className="shrink-0 text-xl font-bold tracking-wide sm:text-2xl">
          Exclusive
        </Link>

        <ul className="hidden items-center gap-6 lg:flex lg:gap-12">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={`pb-1 text-base ${
                  pathname === link.href ? "border-b border-black/50" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 lg:gap-5">
          <SearchBar />
          {/* showUser: ei page-e user icon dekhabe kina */}
          <NavIcons showUser={showUserIcon(pathname)} />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center lg:hidden"
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-black/10 bg-white px-4 py-4 lg:hidden">
          <ul className="mx-auto flex max-w-[1170px] flex-col">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`block border-b border-black/10 py-3 text-base ${
                    pathname === link.href ? "font-medium text-[#DB4444]" : ""
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}