import React from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative">
      <div className="bg-gradient-to-r from-gray-900 via-purple-900 to-orange-500 rounded-2xl p-8 lg:p-12 text-white overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 space-y-6">
            <Badge className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2">
              Новинка
            </Badge>
            
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold">
                Новий рівень<br />
                від <span className="text-orange-400">Apple</span>
              </h1>
              
              <div className="space-y-2 text-lg text-gray-200">
                <p>iPhone Air</p>
                <p>iPhone 17 | 17 Pro | 17 Pro Max</p>
                <p>Watch Series 11 | SE 3 | Ultra 3</p>
                <p>AirPods Pro 3</p>
              </div>
            </div>

            <Button 
              size="lg" 
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 text-lg font-semibold rounded-full"
            >
              Передзамовлення
            </Button>
          </div>

          <div className="lg:w-1/2 mt-8 lg:mt-0 flex justify-center items-center">
            <div className="relative">
              {/* iPhone mockup */}
              <div className="w-48 h-80 bg-orange-400 rounded-3xl shadow-2xl transform rotate-12 relative">
                <div className="absolute top-4 left-4 right-4 bottom-4 bg-black rounded-2xl flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              
              {/* AirPods mockup */}
              <div className="absolute -top-4 -right-8 w-24 h-32 bg-white rounded-2xl shadow-lg transform -rotate-12">
                <div className="absolute top-2 left-2 right-2 bottom-2 bg-gray-100 rounded-xl"></div>
              </div>
              
              {/* Watch mockup */}
              <div className="absolute -bottom-4 -left-8 w-20 h-24 bg-gray-800 rounded-xl shadow-lg transform rotate-6">
                <div className="absolute top-1 left-1 right-1 bottom-1 bg-black rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>

        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
      </div>
    </section>
  );
};

export default HeroSection;