import HeroCarousel from "@/components/HeroCarousel";
import CategoryGrid from "@/components/CategoryGrid";
import ProductCarousel from "@/components/ProductCarousel";
import BlogSection from "@/components/BlogSection";
import {
  newestProducts,
  bestsellerProducts,
  exclusiveProducts,
} from "@/data/products";

export default function Home() {
  return (
    <>
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Category Grid */}
      <CategoryGrid />

      {/* Newest Edition Products */}
      <ProductCarousel
        title="OUR NEWEST EDITION"
        products={newestProducts}
        viewAllLink="#"
      />

      {/* Divider */}
      <div className="container mx-auto px-4">
        <hr className="border-gray-200" />
      </div>

      {/* Bestsellers */}
      <ProductCarousel
        title="Reshmi Pallu Bestsellers"
        products={bestsellerProducts}
        viewAllLink="#"
      />

      {/* Divider */}
      <div className="container mx-auto px-4">
        <hr className="border-gray-200" />
      </div>

      {/* Exclusive Items */}
      <ProductCarousel
        title="Reshmi Pallu Exclusive Items"
        products={exclusiveProducts}
        viewAllLink="#"
      />

      {/* Blog Section */}
      <BlogSection />
    </>
  );
}
