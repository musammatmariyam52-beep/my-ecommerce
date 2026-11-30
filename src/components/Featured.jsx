"use client";
import Link from "next/link";
import Image from "next/image";

export default function Featured() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      {/* উপরের ছোট লাল বার ও Featured লেখা */}
      <div className="flex items-center gap-4">
        <div className="h-10 w-5 rounded bg-[#DB4444]" />
        <p className="font-semibold text-[#DB4444]">Featured</p>
      </div>

      {/* সেকশন টাইটেল */}
      <div className="mt-5 mb-12">
        <h2 className="text-3xl font-semibold tracking-wider text-black md:text-4xl">
          New Arrival
        </h2>
      </div>

      {/* মূল গ্রিড লেআউট (বামে ১টি বড় কার্ড + ডানে ৩টি কার্ড) */}
      <div className="grid grid-cols-1 gap-[30px] lg:grid-cols-2">
        
        {/* ১. বাম পাশের বড় কার্ড: PlayStation 5 */}
        <div className="group relative flex h-[500px] lg:h-[600px] items-end overflow-hidden rounded bg-black p-8 text-white">
          <Image
            src="/Images/remote.png"
            alt="PlayStation 5"
            width={511}
            height={511}
            className="absolute inset-0 mx-auto mt-auto h-[85%] w-[85%] object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
          />
          {/* লেখার নিচে হালকা কালো শ্যাডো যাতে লেখা স্পষ্ট দেখা যায় */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="relative z-10 max-w-[260px] space-y-3">
            <h3 className="text-2xl font-semibold tracking-wide">
              PlayStation 5
            </h3>
            <p className="text-sm leading-relaxed text-gray-300">
              Black and White version of the PS5 coming out on sale.
            </p>
            <div className="pt-1">
              <Link
                href="/shop?category=tablets"
                className="inline-block border-b border-white/60 pb-1 text-base font-medium transition hover:border-white"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>

        {/* ডান পাশের কলাম (উপরে ১টি চওড়া কার্ড + নিচে ২টি ছোট কার্ড) */}
        <div className="flex flex-col gap-[30px]">
          
          {/* ২. উপরের চওড়া কার্ড: Women's Collections */}
          <div className="group relative flex h-[285px] items-end overflow-hidden rounded bg-[#0D0D0D] p-6 sm:p-8 text-white">
            <Image
              src="/Images/womens-collection.png"
              alt="Women's Collections"
              width={432}
              height={286}
              className="absolute right-0 bottom-0 h-full w-[70%] object-cover object-right transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />

            <div className="relative z-10 max-w-[260px] space-y-3">
              <h3 className="text-2xl font-semibold tracking-wide">
                Women’s Collections
              </h3>
              <p className="text-sm leading-relaxed text-gray-300">
                Featured woman collections that give you another vibe.
              </p>
              <div className="pt-1">
                <Link
                  href="/shop?category=womens-dresses"
                  className="inline-block border-b border-white/60 pb-1 text-base font-medium transition hover:border-white"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>

          {/* নিচের ২টি কার্ডের রো */}
          <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-2">
            
            {/* ৩. নিচের বাম কার্ড: Speakers */}
            <div className="group relative flex h-[285px] items-end overflow-hidden rounded bg-black p-6 text-white">
              {/* স্পিকারের পেছনের সফট গ্লো */}
              <div className="pointer-events-none absolute inset-0 m-auto h-36 w-36 rounded-full bg-white/25 blur-2xl" />
              
              <Image
                src="/Images/speakers.png"
                alt="Speakers"
                width={210}
                height={222}
                className="absolute inset-0 m-auto h-[75%] w-[75%] object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="relative z-10 space-y-2">
                <h3 className="text-2xl font-semibold tracking-wide">
                  Speakers
                </h3>
                <p className="text-sm text-gray-300">
                  Amazon wireless speakers
                </p>
                <div className="pt-1">
                  <Link
                    href="/shop?category=mobile-accessories"
                    className="inline-block border-b border-white/60 pb-1 text-base font-medium transition hover:border-white"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>

            {/* ৪. নিচের ডান কার্ড: Perfume */}
            <div className="group relative flex h-[285px] items-end overflow-hidden rounded bg-black p-6 text-white">
              {/* পারফিউমের পেছনের সফট গ্লো */}
              <div className="pointer-events-none absolute inset-0 m-auto h-36 w-36 rounded-full bg-white/25 blur-2xl" />

              <Image
                src="/Images/perfume.png"
                alt="Perfume"
                width={270}
                height={284}
                className="absolute inset-0 m-auto h-[75%] w-[75%] object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="relative z-10 space-y-2">
                <h3 className="text-2xl font-semibold tracking-wide">
                  Perfume
                </h3>
                <p className="text-sm text-gray-300">
                  GUCCI INTENSE OUD EDP
                </p>
                <div className="pt-1">
                  <Link
                    href="/shop?category=fragrances"
                    className="inline-block border-b border-white/60 pb-1 text-base font-medium transition hover:border-white"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
