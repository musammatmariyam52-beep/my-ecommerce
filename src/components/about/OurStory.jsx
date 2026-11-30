import Image from "next/image";

export default function OurStory() {
  return (
    <section className="mt-16 grid items-center gap-12 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-semibold tracking-widest md:text-5xl">
          Our Story
        </h1>

        <div className="mt-10 max-w-[525px] space-y-6 text-base leading-7">
          <p>
            Launched in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active presence in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sellers and 300 brands and serves 3 millions customers
            across the region.
          </p>
          <p>
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assortment in categories
            ranging from consumer.
          </p>
        </div>
      </div>

      <div className="relative aspect-[625/540] w-full overflow-hidden rounded">
        <Image
          src="/Images/about-hero.png"
          alt="Our story"
          fill
          priority
          className="object-cover"
        />
      </div>
    </section>
  );
}