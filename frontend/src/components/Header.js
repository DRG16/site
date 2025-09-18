import React, { useState } from "react";
import { Search, User, Heart, ShoppingCart, Phone, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-gradient-to-r from-yellow-400 to-orange-400 shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top row with contact info */}
        <div className="hidden lg:flex items-center justify-between py-2 text-sm">
          <div className="flex items-center space-x-6 text-gray-700">
            <span>Дніпро</span>
            <a href="#" className="hover:text-gray-900 transition-colors">Магазини</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Акції</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Розпродаж</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Б/У та уцінка</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Обмін / оцінка</a>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span className="font-semibold">0 800 309 800</span>
              <span className="text-xs">Безкоштовно</span>
            </div>
            <span className="text-xs">УКР | РУС</span>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-gray-700 hover:text-gray-900"
            >
              <Menu className="w-6 h-6" />
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                T
              </div>
              <span className="text-2xl font-bold text-gray-800">touch</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg">
            <div className="w-6 h-6 bg-white/20 rounded"></div>
            <span className="font-medium">Каталог товарів</span>
          </div>

          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative">
              <Input
                type="text"
                placeholder="Пошук..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-12 py-3 rounded-full border-0 shadow-md"
              />
              <Button
                size="icon"
                className="absolute right-0 top-0 h-full px-4 bg-blue-600 hover:bg-blue-700 rounded-r-full"
              >
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-gray-700 hover:text-gray-900">
              Авторизація
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-700 hover:text-gray-900">
              <Heart className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-700 hover:text-gray-900">
              <User className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-700 hover:text-gray-900 relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;