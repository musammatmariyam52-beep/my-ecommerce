"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"; // 🔴 REDUX
import { fetchCategories, setCategory } from "@/redux/shopSlice"; // 🔴 REDUX

const colors = [
  { name: "Color 1", dot: "bg-black" },
  { name: "Color 2", dot: "bg-red-600" },
  { name: "Color 3", dot: "bg-green-500" },
];

const VISIBLE_COUNT = 9; // prothome koyta category dekhabe

export default function ShopSidebar() {
  const dispatch = useDispatch(); // 🔴 REDUX
  const { categories, categoriesStatus, selectedCategory } = useSelector(
    (state) => state.shop
  );

  const [showAll, setShowAll] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null);

  // 🔴 REDUX: category list ane
  useEffect(() => {
    if (categoriesStatus === "idle") {
      dispatch(fetchCategories());
    }
  }, [categoriesStatus, dispatch]);

  const visibleCategories = showAll
    ? categories
    : categories.slice(0, VISIBLE_COUNT);

  const itemClass = (active) =>
    `text-left text-base transition hover:text-[#DB4444] ${
      active ? "font-semibold text-[#DB4444]" : ""
    }`;

  return (
    <aside>
      {/* Shop by Category */}
      <h2 className="text-xl font-semibold">Shop by Category</h2>

      <ul className="mt-6 space-y-4">
        <li>
          {/* 🔴 REDUX: category select */}
          <button
            onClick={() => dispatch(setCategory("all"))}
            className={itemClass(selectedCategory === "all")}
          >
            All Products
          </button>
        </li>

        {categoriesStatus === "loading" && (
          <li className="text-sm text-black/50">Loading...</li>
        )}
        {categoriesStatus === "failed" && (
          <li className="text-sm text-[#DB4444]">Failed to load categories</li>
        )}

        {visibleCategories.map((cat) => (
          <li key={cat.slug}>
            <button
              onClick={() => dispatch(setCategory(cat.slug))}
              className={itemClass(selectedCategory === cat.slug)}
            >
              {cat.name}
            </button>
          </li>
        ))}
      </ul>

      {categories.length > VISIBLE_COUNT && (
        <button
          onClick={() => setShowAll((prev) => !prev)}
          className="mt-4 text-sm text-black/50 underline hover:text-black"
        >
          {showAll ? "Show less" : "Show all categories"}
        </button>
      )}

      {/* Shop by Color */}
      <h2 className="mt-12 text-xl font-semibold">Shop by Color</h2>

      <ul className="mt-6 space-y-5">
        {colors.map((color) => (
          <li key={color.name}>
            <button
              onClick={() =>
                setSelectedColor((prev) =>
                  prev === color.name ? null : color.name
                )
              }
              className={`flex items-center gap-3 text-base transition ${
                selectedColor === color.name
                  ? "font-semibold text-black"
                  : "text-black/50 hover:text-black"
              }`}
            >
              <span className={`h-3 w-3 rounded-full ${color.dot}`} />
              {color.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}