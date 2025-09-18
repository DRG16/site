import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { popularCategories } from "../mockData";

const PopularCategories = () => {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
          Популярні категорії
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

      <div className="grid grid-cols-3 lg:grid-cols-6 gap-4">
        {popularCategories.map((category, index) => (
          <a
            key={index}
            href={category.link}
            className="group flex flex-col items-center p-4 bg-white rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full mb-3 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
              <img 
                src={category.image} 
                alt={category.name}
                className="w-10 h-10 object-contain"
              />
            </div>
            <span className="text-sm font-medium text-gray-700 text-center group-hover:text-blue-600 transition-colors">
              {category.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default PopularCategories;