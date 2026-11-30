import Hero from "@/components/Hero";
import FlashSales from "@/components/FlashSales";
import BrowseByCategory from "@/components/BrowseByCategory";
import BestSellingProducts from "@/components/BestSellingProducts";
import MusicBanner from "@/components/MusicBanner";
import ExploreProducts from "@/components/ExploreProducts";
import Featured from "@/components/Featured";
import Services from "@/components/about/Services";
export default function Home() {
  return (
    <>
      <Hero />
      <FlashSales />
      <BrowseByCategory/>
      <BestSellingProducts/>
      <MusicBanner/>
      <ExploreProducts/>
      <Featured/>
      <Services/>
    </>
  );
}