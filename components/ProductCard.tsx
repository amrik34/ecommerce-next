"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import Image from "next/image";
import { Star } from "lucide-react";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
}

export default function ProductCard({
  id,
  title,
  price,
  image,
  rating,
  reviews,
  inStock,
}: ProductCardProps) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(
      addToCart({
        id,
        title,
        price,
        quantity: 1,
        image,
      }),
    );
  };

  return (
    <div className="border rounded-xl p-4 hover:shadow-lg transition bg-white">
      <div className="relative w-full h-48 mb-4 bg-gray-100 rounded-lg overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>

      <h3 className="font-semibold text-lg line-clamp-2">{title}</h3>
      
      <div className="flex items-center gap-1 mb-2">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
            />
          ))}
        </div>
        <span className="text-xs text-gray-600">({reviews})</span>
      </div>

      <p className="text-gray-700 font-bold mb-3">${price.toFixed(2)}</p>
      
      <button
        onClick={handleAdd}
        disabled={!inStock}
        className={`w-full py-2 rounded-lg font-medium transition ${
          inStock
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
      >
        {inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}
