"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="product-card group flex-shrink-0 w-[220px] sm:w-[250px] md:w-[280px]">
      <Link href="#" className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg mb-3">
          {/* Primary Image */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${product.color} transition-opacity duration-300`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white/80 text-sm font-medium">
                {product.type}
              </span>
            </div>
          </div>

          {/* Hover Image */}
          <div
            className={`product-image-hover absolute inset-0 bg-gradient-to-br ${product.hoverColor} opacity-0 transition-opacity duration-300`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {product.type}
              </span>
            </div>
          </div>

          {/* Discount Badge */}
          {product.discount && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              Save {product.discount}%
            </div>
          )}

          {/* Add to Cart Button */}
          <button
            className="add-to-cart-btn absolute bottom-3 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 opacity-0 translate-y-4 transition-all duration-300 hover:bg-black hover:text-white shadow-lg"
            onClick={(e) => {
              e.preventDefault();
              // Add to cart logic here
            }}
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>

        {/* Product Info */}
        <div className="space-y-1">
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {product.type}
          </span>
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-snug">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
