"use client";

import {Suspense} from "react";
import {useSearchParams} from "next/navigation";
import ProductCard from "@/components/ProductCard";
import {useSearch} from "@/hooks/useSearch";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const results = useSearch(query);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Search Results</h1>
      <p className="text-gray-600 mb-8">
        {results.length} product{results.length !== 1 ? "s" : ""} found for "
        {query}"
      </p>

      {results.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            No products found matching your search.
          </p>
          <p className="text-gray-500 mt-2">Try a different search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((product) => (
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
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}
