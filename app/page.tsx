import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import {products} from "@/utils/data/products";

export default function HomePage() {
  return (
    <>
      <Hero />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
        <p className="text-gray-600 mb-8">
          Discover our latest tech products and accessories
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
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
      </main>
    </>
  );
}
