const stats = [
  {
    value: "10.5k",
    label: "Sellers active our site",
    icon: (
      <>
        <path d="M3 9l1-5h16l1 5" />
        <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
        <path d="M5 12v8h14v-8" />
        <path d="M10 20v-5h4v5" />
      </>
    ),
  },
  {
    value: "33k",
    label: "Monthly Product Sale",
    active: true,
    icon: (
      <>
        <line x1="12" y1="3" x2="12" y2="21" />
        <path d="M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" />
      </>
    ),
  },
  {
    value: "45.5k",
    label: "Customer active in our site",
    icon: (
      <>
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
  },
  {
    value: "25k",
    label: "Annual gross sale in our site",
    icon: (
      <>
        <path d="M8 3h8l-2 4h-4z" />
        <path d="M10 7c-4 3-6 6-6 10a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4c0-4-2-7-6-10" />
      </>
    ),
  },
];

/* Stat card: hover korle red hoy, 33k default red */
function StatCard({ icon, value, label, active }) {
  return (
    <div
      className={`group rounded border px-6 py-8 text-center transition ${
        active
          ? "border-[#DB4444] bg-[#DB4444] text-white shadow-lg"
          : "border-black/30 bg-white hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white hover:shadow-lg"
      }`}
    >
      <div
        className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${
          active ? "bg-white/30" : "bg-black/30 group-hover:bg-white/30"
        }`}
      >
        <div
          className={`flex h-[58px] w-[58px] items-center justify-center rounded-full ${
            active
              ? "bg-white text-black"
              : "bg-black text-white group-hover:bg-white group-hover:text-black"
          }`}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {icon}
          </svg>
        </div>
      </div>

      <p className="mt-6 text-3xl font-bold tracking-wider">{value}</p>
      <p className="mt-2 text-sm">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <StatCard key={item.value} {...item} />
      ))}
    </section>
  );
}