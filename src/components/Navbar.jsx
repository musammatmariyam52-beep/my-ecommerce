"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, showUserIcon } from "@/config/navbar";
import SearchBar from "./navbar/SearchBar";
import NavIcons from "./navbar/NavIcons";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className=" sticky top-0 z-50 border-b border-black/30">
      <nav className="mx-auto flex max-w-[1170px] items-center justify-between gap-6 px-4 py-5">
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Exclusive
        </Link>

        <ul className="flex items-center gap-6 md:gap-12">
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

        <div className="flex items-center gap-5">
          <SearchBar />
          {/* showUser: ei page-e user icon dekhabe kina */}
          <NavIcons showUser={showUserIcon(pathname)} />
        </div>
      </nav>
    </header>
  );
}