import { AppBanner } from "@/components/app-banner";
import { CategoryGrid } from "@/components/category-grid";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { SupplierSection } from "@/components/supplier-section";
import { Testimonials } from "@/components/testimonials";
import { TrendingProducts } from "@/components/trending-products";
import { ValueProps } from "@/components/value-props";

export default function Home() {
  return (
    <main className="space-y-16 pb-16">
      <Hero />
      <ValueProps />
      <CategoryGrid />
      <TrendingProducts />
      <SupplierSection />
      <Testimonials />
      <AppBanner />
      <Footer />
    </main>
  );
}
