import {useState} from "react";

export function useFilter(products: any[]) {
  const [filters, setFilters] = useState({
    category: "",
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
    inStock: false,
  });

  const [sortBy, setSortBy] = useState<
    "price-asc" | "price-desc" | "rating" | "newest"
  >("newest");

  const filteredProducts = products
    .filter((product) => {
      if (filters.category && product.category !== filters.category)
        return false;
      if (product.price < filters.minPrice || product.price > filters.maxPrice)
        return false;
      if (product.rating < filters.minRating) return false;
      if (filters.inStock && !product.inStock) return false;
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

  return {
    filters,
    setFilters,
    sortBy,
    setSortBy,
    filteredProducts,
  };
}
