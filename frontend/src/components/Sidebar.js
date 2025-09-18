import React from "react";
import { ChevronRight } from "lucide-react";
import { categories } from "../mockData";

const Sidebar = () => {
  return (
    <div className="w-80 bg-white shadow-lg border-r border-gray-200 hidden lg:block">
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
          Популярні категорії
        </h3>
        
        <nav className="space-y-1">
          {categories.map((category) => (
            <a
              key={category.id}
              href={category.link}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <span className="text-sm">{category.icon}</span>
                <span className="text-sm font-medium">{category.name}</span>
              </div>
              {category.hasSubmenu && (
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
              )}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;