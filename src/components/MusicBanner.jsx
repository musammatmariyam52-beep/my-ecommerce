"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function MusicBanner() {
  const [timeLeft, setTimeLeft] = useState(null);

  // রিয়েল-টাইম লাইভ কাউন্টডাউন টাইমার (5 Days 23 Hours 59 Minutes 35 Seconds)
  useEffect(() => {
    const target =
      Date.now() + ((5 * 24 + 23) * 60 * 60 + 59 * 60 + 35) * 1000;

    const tick = () => setTimeLeft(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.floor((timeLeft ?? 0) / 1000);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  // ডিজাইন অনুযায়ী ৪টি গোল সার্কেল টাইমার (Hours, Days, Minutes, Seconds)
  const timerItems = [
    { value: hours, label: "Hours" },
    { value: days, label: "Days" },
    { value: minutes, label: "Minutes" },
    { value: seconds, label: "Seconds" },
  ];

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-12">
      <div className="relative overflow-hidden bg-black px-6 py-12 md:px-14 md:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          
          {/* বাম পাশের কন্টেন্ট (Categories, Title, Countdown, Buy Now Button) */}
          <div className="z-10 space-y-7 lg:col-span-6">
            <p className="text-base font-semibold text-[#00FF66]">
              Categories
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-wider text-white sm:text-4xl md:text-5xl">
              Enhance Your <br /> Music Experience
            </h2>

            {/* ৪টি সাদা গোল কাউন্টডাউন সার্কেল */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {timerItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white text-black shadow-md"
                >
                  <span className="text-base font-bold leading-none">
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="mt-1 text-[11px] font-medium">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Buy Now! অ্যাক্টিভ বাটন (ক্লিক করলে Error / 404 পেজে যাবে) */}
            <div className="pt-2">
              <Link
                href="/jbl-boombox-offer" 
                className="inline-block rounded bg-[#00FF66] px-12 py-4 text-base font-medium text-white transition hover:bg-[#00e05a] active:scale-95"
              >
                Buy Now!
              </Link>
            </div>
          </div>

          {/* ডান পাশের JBL স্পিকার ইমেজ ও ব্যাকগ্রাউন্ড গ্লো ইফেক্ট */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            {/* স্পিকারের পেছনের সফট সাদা/ধূসর আলো (Radial Glow) */}
            <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-white/25 blur-[90px] sm:h-[380px] sm:w-[380px]" />

            {/* আপনার নিজের ডাউনলোড করা JBL স্পিকারের PNG ছবি এখানে বসাবেন */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Images/musicSpeaker.png"
              alt="JBL Boombox Speaker"
              className="relative z-10 w-full max-w-[520px] object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-105"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
