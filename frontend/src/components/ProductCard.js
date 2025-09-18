import React, { useState } from "react";
import { Heart, BarChart3, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const ProductCard = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const formatPrice = (price) => {
    return price.toLocaleString('uk-UA') + ' ₴';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-4 group">
      <div className="relative mb-4">
        {/* Product badges */}
        <div className="absolute top-2 left-2 z-10 space-y-1">
          {product.isSale && (
            <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1">
              Розпродаж
            </Badge>
          )}
          {product.isNew && (
            <Badge className="bg-green-500 hover:bg-green-600 text-white text-xs px-2 py-1">
              Новинка
            </Badge>
          )}
          {product.isUsed && (
            <Badge className="bg-orange-500 hover:bg-orange-600 text-white text-xs px-2 py-1">
              Уцінка
            </Badge>
          )}
        </div>

        {/* Product image */}
        <div className="relative overflow-hidden rounded-lg bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-contain group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Action buttons */}
          <div className="absolute top-2 right-2 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className={`w-8 h-8 bg-white/90 hover:bg-white ${isLiked ? 'text-red-500' : 'text-gray-500'}`}
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className="w-4 h-4" fill={isLiked ? "currentColor" : "none"} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 bg-white/90 hover:bg-white text-gray-500"
            >
              <BarChart3 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Product code */}
        <p className="text-xs text-gray-500 mt-2">Код: {product.code}</p>
      </div>

      {/* Product info */}
      <div className="space-y-3">
        <h3 className="font-medium text-gray-800 line-clamp-2 text-sm leading-5 hover:text-blue-600 transition-colors cursor-pointer">
          {product.name}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-xs text-blue-600 hover:underline cursor-pointer">
              {product.reviews} відгуків
            </span>
          </div>
        )}

        {/* Color options */}
        {product.colors && product.colors.length > 1 && (
          <div className="space-y-2">
            <p className="text-xs text-gray-600">Колір:</p>
            <div className="flex flex-wrap gap-1">
              {product.colors.slice(0, 4).map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColor(index)}
                  className={`w-6 h-6 rounded border-2 ${
                    selectedColor === index ? 'border-blue-500' : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: color.toLowerCase().includes('black') ? '#000' : 
                           color.toLowerCase().includes('white') ? '#fff' :
                           color.toLowerCase().includes('blue') ? '#3b82f6' :
                           color.toLowerCase().includes('gray') ? '#6b7280' :
                           color.toLowerCase().includes('silver') ? '#d1d5db' : '#f3f4f6' }}
                  title={color}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-xs text-gray-500">+{product.colors.length - 4}</span>
              )}
            </div>
          </div>
        )}

        {/* Monthly payment */}
        {product.monthlyPayment && (
          <div className="flex items-center space-x-2 text-xs">
            <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
              в кредит
            </div>
            <span className="text-gray-600">
              Від <strong>{product.monthlyPayment}₴</strong> на міс.
            </span>
          </div>
        )}

        {/* Price */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            {product.oldPrice && (
              <>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="text-sm text-red-500 font-medium">
                  -{product.discount}
                </span>
              </>
            )}
          </div>
          <div className="text-xl font-bold text-gray-900">
            {formatPrice(product.price)}
            <span className="text-sm font-normal text-gray-500"> / шт</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;