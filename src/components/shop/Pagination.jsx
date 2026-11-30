const MAX_BUTTONS = 4; // ekshathe koyta number dekhabe

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  // current page-er chari pashe number-er window
  let start = Math.max(1, page - 1);
  const end = Math.min(totalPages, start + MAX_BUTTONS - 1);
  start = Math.max(1, end - MAX_BUTTONS + 1);

  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const base =
    "flex h-10 min-w-10 items-center justify-center rounded px-3 text-sm transition";
  const idle = "bg-[#F5F5F5] hover:bg-black hover:text-white";
  const disabled =
    "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#F5F5F5] disabled:hover:text-black";

  return (
    <nav aria-label="Pagination" className="mt-14 flex flex-wrap items-center gap-3">
      {/* Previous */}
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={`${base} ${idle} ${disabled}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 6 9 12 15 18" />
        </svg>
      </button>

      {/* Page numbers */}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={`${base} ${p === page ? "bg-black text-white" : idle}`}
        >
          {p}
        </button>
      ))}

      {/* Next */}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className={`${base} ${idle} ${disabled}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 6 15 12 9 18" />
        </svg>
      </button>
    </nav>
  );
}