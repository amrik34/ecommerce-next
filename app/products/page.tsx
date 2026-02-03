"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/utils/data/products";

export default function ProductsPage() {
  const [filters, setFilters] = useState({
    category: "",
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
  });

  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc" | "rating" | "newest">(
    "newest"
  );

  const categories = Array.from(new Set(products.map((p) => p.category))).sort();

  const filteredProducts = products
    .filter((product) => {
      if (filters.category && product.category !== filters.category) return false;
      if (product.price < filters.minPrice || product.price > filters.maxPrice)
        return false;
      if (product.rating < filters.minRating) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.id - a.id;
        default:
          return 0;
      }
    });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-24">
            <h3 className="text-xl font-bold mb-6">Filters</h3>

            {/* Category Filter */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Category</label>
              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, category: e.target.value }))
                }
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Price Range</label>
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-gray-600">Min: ${filters.minPrice}</label>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={filters.minPrice}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        minPrice: parseInt(e.target.value),
                      }))
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600">Max: ${filters.maxPrice}</label>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        maxPrice: parseInt(e.target.value),
                      }))
                    }
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Min Rating</label>
              <select
                value={filters.minRating}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    minRating: parseFloat(e.target.value),
                  }))
                }
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="0">All Ratings</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="5">5 Stars</option>
              </select>
            </div>

            <button
              onClick={() =>
                setFilters({
                  category: "",
                  minPrice: 0,
                  maxPrice: 1000,
                  minRating: 0,
                })
              }
              className="w-full bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 text-sm font-medium"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Products Section */}
        <div className="lg:col-span-3">
          {/* Sort Bar */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">All Products</h1>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as "price-asc" | "price-desc" | "rating" | "newest"
                  )
                }
                className="p-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-gray-600 mb-6">
            Showing {filteredProducts.length} of {products.length} products
          </p>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products found matching your filters.</p>
              <button
                onClick={() =>
                  setFilters({
                    category: "",
                    minPrice: 0,
                    maxPrice: 1000,
                    minRating: 0,
                  })
                }
                className="mt-4 text-blue-600 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  price={product.price}
                  image={product.image}
                  rating={product.rating}
                  reviews={product.reviews}
                  inStock={product.inStock}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
