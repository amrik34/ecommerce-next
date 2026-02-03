import ProductGallery from "@/components/ProductGallery";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import {getProductById, getRelatedProducts} from "@/services/products";
import {notFound} from "next/navigation";
import {Star, Package, Truck, Shield} from "lucide-react";

export default async function ProductDetailPage({
  params,
}: {
  params: {id: number};
}) {
  const product = await getProductById(params.id);

  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product.category, product.id);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        <ProductGallery images={product.images} />

        <div>
          <div className="mb-4">
            <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              {product.category}
            </span>
          </div>

          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              ({product.reviews} reviews)
            </span>
          </div>

          <p className="text-4xl text-blue-600 font-bold mb-6">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex gap-3 p-4 bg-gray-50 rounded-lg">
              <Package size={24} className="text-blue-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">Free Shipping</p>
                <p className="text-xs text-gray-600">On orders over $50</p>
              </div>
            </div>
            <div className="flex gap-3 p-4 bg-gray-50 rounded-lg">
              <Shield size={24} className="text-blue-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">1 Year Warranty</p>
                <p className="text-xs text-gray-600">Full protection</p>
              </div>
            </div>
            <div className="flex gap-3 p-4 bg-gray-50 rounded-lg">
              <Truck size={24} className="text-blue-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">Fast Delivery</p>
                <p className="text-xs text-gray-600">2-3 business days</p>
              </div>
            </div>
          </div>

          {/* Stock Status */}
          <div className="mb-6">
            {product.inStock ? (
              <p className="text-green-600 font-semibold flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-green-600 rounded-full"></span>
                In Stock
              </p>
            ) : (
              <p className="text-red-600 font-semibold">Out of Stock</p>
            )}
          </div>

          <AddToCartButton
            product={{
              id: product.id,
              title: product.title,
              price: product.price,
              quantity: 0,
              image: product.images[0],
            }}
          />
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard
                key={relProduct.id}
                id={relProduct.id}
                title={relProduct.title}
                price={relProduct.price}
                image={relProduct.image}
                rating={relProduct.rating}
                reviews={relProduct.reviews}
                inStock={relProduct.inStock}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
