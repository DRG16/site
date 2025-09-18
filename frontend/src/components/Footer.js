import React from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                T
              </div>
              <span className="text-xl font-bold">touch</span>
            </div>
            <p className="text-gray-400 text-sm">
              Інтернет-магазин електроніки та побутової техніки з 2009 року. 
              Низькі ціни, оригінальна техніка, широкий вибір аксесуарів.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Категорії</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Техніка Apple</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Техніка Xiaomi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Смартфони</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ноутбуки</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Планшети</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Аксесуари</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Сервіси</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Кредит</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Доставка та оплата</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Гарантія</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Повернення товару</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Обмін / оцінка</a></li>
              <li><a href="#" className="hover:text-white transition-colors">TOUCH технік</a></li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Контакти</h3>
            <div className="space-y-3 text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <div>
                  <p className="font-semibold text-white">0 800 309 800</p>
                  <p className="text-xs">Безкоштовно по Україні</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <div>
                  <p className="font-semibold text-white">044 39 39 800</p>
                  <p className="text-xs">Безкоштовно по Києву</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1" />
                <div>
                  <p className="font-semibold text-white">Дніпро</p>
                  <p className="text-xs">Режим роботи:</p>
                  <p className="text-xs">Пн-Сб: 09:00 - 21:00</p>
                  <p className="text-xs">Нд: 09:00 - 20:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            <p>© 2025 Touch. Усі права захищені.</p>
          </div>
          <div className="flex items-center space-x-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Політика конфіденційності</a>
            <a href="#" className="hover:text-white transition-colors">Умови користування</a>
            <span>УКР | РУС</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;