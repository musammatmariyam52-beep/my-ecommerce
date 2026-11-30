const services = [
  {
    title: "FREE AND FAST DELIVERY",
    text: "Free delivery for all orders over $140",
    icon: (
      <>
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </>
    ),
  },
  {
    title: "24/7 CUSTOMER SERVICE",
    text: "Friendly 24/7 customer support",
    icon: (
      <>
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </>
    ),
  },
  {
    title: "MONEY BACK GUARANTEE",
    text: "We return money within 30 days",
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
  },
];

function ServiceCard({ service }) {
  return (
    <div className="text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-black/30">
        <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black text-white">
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
            {service.icon}
          </svg>
        </div>
      </div>

      <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
      <p className="mt-2 text-sm">{service.text}</p>
    </div>
  );
}

export default function Services() {
  return (
    <section className="mx-auto mt-32 grid max-w-[900px] gap-12 md:grid-cols-3 p-15">
      {services.map((service) => (
        <ServiceCard key={service.title} service={service} />
      ))}
    </section>
  );
}