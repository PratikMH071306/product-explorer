"use client";

import { useEffect, useState } from "react";
import { fetchProducts } from "@/lib/api";
import { Product } from "@/types/product";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import FavoritesToggle from "@/components/FavoritesToggle";
import LoadingGrid from "@/components/LoadingGrid";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) => {
    const matchTitle = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    return matchTitle && matchCategory;
  });

  if (loading) return <LoadingGrid />;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  return (
    <main className="p-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          products={products}
          value={category}
          onChange={setCategory}
        />
        <FavoritesToggle value={showFavorites} onChange={setShowFavorites} />
      </div>

      <ProductGrid products={filtered} showFavorites={showFavorites} />
    </main>
  );
}
