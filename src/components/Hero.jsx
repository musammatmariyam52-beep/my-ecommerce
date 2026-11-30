import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Woman’s Fashion", slug: "womens-dresses", arrow: true },
  { name: "Men’s Fashion", slug: "mens-shirts", arrow: true },
  { name: "Electronics", slug: "laptops" },
  { name: "Home & Lifestyle", slug: "home-decoration" },
  { name: "Medicine", slug: "skin-care" },
  { name: "Sports & Outdoor", slug: "sports-accessories" },
  { name: "Baby’s & Toys", slug: "" }, // dummyjson e match nai, tai shob product
  { name: "Groceries &", slug: "groceries" },
  { name: "Health & Beauty", slug: "beauty" },
];

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-292.5 flex-col px-4 md:flex-row pb-17">
      {/* Sidebar */}
      <aside className="border-black/30 py-8 md:w-60 md:border-r md:pr-6">
        <ul className="space-y-4">
          {categories.map((cat) => (
            <li key={cat.name}>
              <Link
                href={cat.slug ? `/shop?category=${cat.slug}` : "/shop"}
                className="flex items-center justify-between text-base hover:text-[#DB4444] transition"
              >
                {cat.name}
                {cat.arrow && (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 6 15 12 9 18" />
                  </svg>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

     {/* Banner */}

<div className="mt-8 flex-1 md:ml-10">
  <div className="flex max-w-[892px] min-h-[344px] items-center justify-between overflow-hidden bg-black px-6 text-white md:px-16">
    {/* Left text */}
    <div>
      <div className="mb-5 flex items-center gap-6">
        <Image src="/Images/appleLogo.png" alt="Apple" width={40} height={49} />
        <span className="text-sm">iPhone 14 Series</span>
      </div>

      <h2 className="mb-5 text-3xl font-semibold leading-tight md:text-5xl md:leading-[60px]">
        Up to 10% <br /> off Voucher
      </h2>

      <Link
        href="/shop?category=smartphones"
        className="inline-flex items-center gap-2 border-b border-white pb-0.5 font-medium transition hover:gap-3 hover:text-[#DB4444] hover:border-[#DB4444]"
      >
        Shop Now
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
          <line x1="4" y1="12" x2="20" y2="12" />
          <polyline points="14 6 20 12 14 18" />
        </svg>
      </Link>
    </div>

    {/* Right image */}
    <Image
      src="/Images/heroImg.png"
      alt="iPhone 14 Series"
      width={420}
      height={344}
      className="hidden h-auto w-72 object-contain md:block lg:w-96"
      priority
    />
  </div>
</div>
    </section>
  );
}