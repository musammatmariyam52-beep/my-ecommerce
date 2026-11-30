"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const GAP = 32; // card-er majher gap (px)

const members = [
  { name: "Tom Cruise", role: "Founder & Chairman", image: "/Images/team-1.png" },
  { name: "Emma Watson", role: "Managing Director", image: "/Images/team-2.png" },
  { name: "Will Smith", role: "Product Designer", image: "/Images/team-3.png" },
];

// Slider cholar jonno 3-er beshi member lage.
// Ekhon test-er jonno ekoi 3 jon-ke repeat kore 7 jon banano hoyeche (7 jon = 5 ta dot).
// Pore nijer real member diye ei array bodle nio.
const team = [...members, ...members, members[0]];

/* Screen onujayi kota card dekhabe: desktop 3, tablet 2, mobile 1 */
function useVisibleCount() {
  const [visible, setVisible] = useState(3);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisible(w >= 1024 ? 3 : w >= 768 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return visible;
}

function SocialIcon({ label, children }) {
  return (
    <a href="#" aria-label={label} className="hover:opacity-60">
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

function TeamCard({ member }) {
  return (
    <div>
      <div className="relative h-[430px] overflow-hidden rounded bg-[#F5F5F5]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-contain object-bottom"
        />
      </div>

      <h3 className="mt-8 text-3xl font-medium tracking-wider">{member.name}</h3>
      <p className="mt-2 text-base">{member.role}</p>

      <div className="mt-4 flex items-center gap-4">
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
  );
}

export default function Team() {
  const visible = useVisibleCount();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  // koita position-e slide kora jay (7 jon, 3 dekhay = 5 position = 5 dot)
  const maxIndex = Math.max(0, team.length - visible);
  const index = Math.min(current, maxIndex);

  const goTo = (i) => setCurrent(Math.max(0, Math.min(i, maxIndex)));

  /* Auto slide: 3 second por por, mouse dile thambe, shesh hole abar prothom-e */
  useEffect(() => {
    if (paused || maxIndex === 0) return;

    const id = setInterval(() => {
      setCurrent((prev) => {
        const safe = Math.min(prev, maxIndex);
        return safe >= maxIndex ? 0 : safe + 1;
      });
    }, 3000);

    return () => clearInterval(id);
  }, [paused, maxIndex]);

  /* Mobile swipe */
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;

    if (diff > 50) goTo(index + 1); // baam-e swipe: porer card
    if (diff < -50) goTo(index - 1); // dan-e swipe: ager card

    touchStartX.current = null;
  };

  return (
    <section className="mt-32">
      {/* Slider window */}
      <div
        className="overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Track: ei ta translate hoye slide kore */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            gap: `${GAP}px`,
            transform: `translateX(calc(${-index} * (100% + ${GAP}px) / ${visible}))`,
          }}
        >
          {team.map((member, i) => (
            <div
              key={i}
              className="flex-none"
              style={{
                width: `calc((100% - ${(visible - 1) * GAP}px) / ${visible})`,
              }}
            >
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      </div>

      {/* Dots (click korle oi position-e jabe) */}
      <div className="mt-10 flex items-center justify-center gap-3">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-3 w-3 rounded-full transition ${
              i === index
                ? "border-2 border-white bg-[#DB4444] ring-1 ring-black/30"
                : "bg-black/30 hover:bg-black/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}