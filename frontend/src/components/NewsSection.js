import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { newsItems } from "../mockData";

const NewsSection = () => {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
          Новинки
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

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {newsItems.map((item) => (
          <a
            key={item.id}
            href={item.link}
            className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <h3 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>
            </div>
          </a>
        ))}
        
        {/* Additional news cards for better layout */}
        <div className="group bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-bold mb-2">Samsung Galaxy S25 FE</h3>
          <p className="text-blue-100 text-sm mb-4">Нова серія з покращеною камерою</p>
          <Button 
            size="sm" 
            variant="secondary" 
            className="bg-white/20 hover:bg-white/30 border-0 text-white"
          >
            Детальніше
          </Button>
        </div>
        
        <div className="group bg-gradient-to-br from-green-500 to-teal-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-bold mb-2">Samsung Galaxy Tab S11</h3>
          <p className="text-green-100 text-sm mb-4">Планшети нового покоління</p>
          <Button 
            size="sm" 
            variant="secondary" 
            className="bg-white/20 hover:bg-white/30 border-0 text-white"
          >
            Переглянути
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;