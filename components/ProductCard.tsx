"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/types/product";
import { getFavorites, toggleFavorite } from "@/lib/storage";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const [favorites, setFavorites] = useState<number[]>(() => getFavorites());

  const isFav = favorites.includes(product.id);

  const handleToggle = () => {
    const updated = toggleFavorite(product.id);
    setFavorites(updated);
  };

  return (
    <div className="border rounded-lg p-3 flex flex-col bg-violet-600 hover:shadow-md transition">
      <Link href={`/products/${product.id}`} className="flex-1">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-full object-contain mb-2"
        />
        <h3 className="text-sm font-semibold line-clamp-2">{product.title}</h3>
        <p className="text-xs text-white mt-1">{product.category}</p>
        <p className="font-bold mt-1">₹ {product.price}</p>
      </Link>

      <button
        onClick={handleToggle}
        className={`mt-2 text-sm rounded px-2 py-1 border ${
          isFav ? "bg-yellow-500" : "bg-white text-black"
        }`}
      >
        {isFav ? "★ Favorite" : "☆ Add Favorite"}
      </button>
    </div>
  );
}
