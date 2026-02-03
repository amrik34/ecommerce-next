import {products} from "@/utils/data/products";

export async function getProductById(id: number) {
  // simulate API delay
  await new Promise((res) => setTimeout(res, 300));

  return products.find((p) => p.id === id) || null;
}

export function getRelatedProducts(categoryId: string, excludeId: number) {
  return products
    .filter((p) => p.category === categoryId && p.id !== excludeId)
    .slice(0, 4);
}

export function getAllCategories() {
  const categories = new Set(products.map((p) => p.category));
  return Array.from(categories).sort();
}

export function getProductsByCategory(category: string) {
  return products.filter((p) => p.category === category);
}
