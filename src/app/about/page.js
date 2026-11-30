import Link from "next/link";
import OurStory from "@/components/about/OurStory";
import Stats from "@/components/about/Stats";
import Team from "@/components/about/Team";
import Services from "@/components/about/Services";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[1170px] px-4 pb-24 pt-16 md:pt-20">
      {/* Breadcrumb */}
      <p className="text-sm">
        <Link href="/" className="text-black/50 hover:text-black">
          Home
        </Link>
        <span className="mx-3 text-black/50">/</span>
        <span>About</span>
      </p>

      <OurStory />
      <Stats />
      <Team />
      <Services />
    </main>
  );
}