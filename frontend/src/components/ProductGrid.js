import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import ProductCard from "./ProductCard";
import { products } from "../mockData";

const ProductGrid = ({ title, type }) => {
  const filteredProducts = products.filter(product => {
    if (type === "sale") return product.isSale;
    if (type === "used") return product.isUsed;
    if (type === "new") return product.isNew;
    return true;
  });

  const getIcon = () => {
    if (type === "sale") return "🔥";
    if (type === "used") return "💰";
    if (type === "new") return "⭐";
    return "📱";
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <span className="text-2xl mr-3">{getIcon()}</span>
          {title}
        </h2>
        <div className="flex space-x-2">
          <Button variant="outline" size="icon" className="w-8 h-8">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="w-8 h-8">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;