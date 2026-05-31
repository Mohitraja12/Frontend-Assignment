// ============================================
// LIB — API fetching utilities
// ============================================

import type { Product, ProductsApiResponse } from "@/types/product";

const BASE_URL = "https://dummyjson.com";
const LIMIT = 20;

export async function fetchProducts(skip = 0, limit = LIMIT): Promise<ProductsApiResponse> {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function searchProducts(
  query: string,
  skip = 0,
  limit = LIMIT
): Promise<ProductsApiResponse> {
  const res = await fetch(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error("Failed to search products");
  return res.json();
}

export async function fetchProductsByCategory(
  category: string,
  skip = 0,
  limit = LIMIT
): Promise<ProductsApiResponse> {
  const res = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error("Failed to fetch category");
  return res.json();
}

export async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/products/categories`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("Failed to fetch categories");
  const data = await res.json();
  // dummyjson returns an array of category slugs (strings), but other APIs
  // or data shapes may return objects. Normalize to string slugs.
  if (!Array.isArray(data)) return [];
  return data.map((item) => {
    if (typeof item === "string") return item;
    if (item && typeof item === "object") {
      // prefer common keys
      return String((item.slug as string) ?? (item.name as string) ?? JSON.stringify(item));
    }
    return String(item);
  });
}

export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}

// Sort products client-side
export function sortProducts(products: Product[], sort: string): Product[] {
  const copy = [...products];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    case "name":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return copy;
  }
}

export function getDiscountedPrice(price: number, discount: number): number {
  return price * (1 - discount / 100);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatCategoryLabel(slug: unknown): string {
  const s = String(slug ?? "").trim();
  if (s === "") return "";
  return s
    .split("-")
    .map((w) => (w.length ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(" ");
}