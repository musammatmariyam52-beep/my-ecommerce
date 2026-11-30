"use client";
import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    // pore ekhane search kaj korbe
    console.log("Search:", search);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="hidden items-center rounded bg-[#F5F5F5] px-5 py-[7px] lg:flex"
    >
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="What are you looking for?"
        className="w-[190px] bg-transparent text-xs outline-none placeholder:text-black/50"
      />
      <button type="submit" aria-label="Search">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.5" y2="16.5" />
        </svg>
      </button>
    </form>
  );
}