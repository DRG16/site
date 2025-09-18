import React from "react";
import HeroSection from "./HeroSection";
import PopularCategories from "./PopularCategories";
import ProductGrid from "./ProductGrid";
import NewsSection from "./NewsSection";

const MainContent = () => {
  return (
    <main className="flex-1 p-4 lg:p-6">
      <div className="space-y-8">
        <PopularCategories />
        <HeroSection />
        <NewsSection />
        <ProductGrid title="Розпродаж" type="sale" />
        <ProductGrid title="Уцінка" type="used" />
        <ProductGrid title="Новинки" type="new" />
      </div>
    </main>
  );
};

export default MainContent;