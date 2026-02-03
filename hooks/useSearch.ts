import {useState, useMemo} from "react";
import {products} from "@/utils/data/products";

export function useSearch(query: string) {
  const results = useMemo(() => {
    if (!query.trim()) return products;

    const lowerQuery = query.toLowerCase();
    return products.filter(
      (product) =>
        product.title.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery),
    );
  }, [query]);

  return results;
}
