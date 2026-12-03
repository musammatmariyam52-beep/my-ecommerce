export default function TopHeader() {
  return (
    <div className="bg-black text-white">
      <div className="mx-auto flex max-w-[1170px] items-center justify-between px-4 py-3 text-sm">
        {/* spacer so the text stays centered */}
        <div className="hidden w-24 md:block" />

        <p className="flex-1 text-center text-xs sm:text-sm">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <a href="#" className="ml-1 whitespace-nowrap font-semibold underline sm:ml-2">
            ShopNow
          </a>
        </p>

        <button className="hidden w-24 items-center justify-end gap-2 md:flex">
          English
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>
    </div>
  );
}