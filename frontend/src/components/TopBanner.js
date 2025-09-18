import React from "react";
import { X } from "lucide-react";

const TopBanner = () => {
  const [isVisible, setIsVisible] = React.useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 text-white py-2 px-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="font-bold text-lg">⚡ Хай!</span>
          <span className="hidden sm:inline">Заряджай</span>
          <span className="bg-yellow-300 text-black px-2 py-1 rounded-full text-sm font-bold">від 499₴</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="hidden md:inline text-sm">Акційні пропозиції на зарядні пристрої</span>
          <button
            onClick={() => setIsVisible(false)}
            className="hover:bg-white/20 p-1 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopBanner;