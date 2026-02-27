import axios from "axios";

const BASE_URL = "https://fakestoreapi.com";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

/* ── Fetch all products ── */
export async function fetchProducts(): Promise<Product[]> {
  const { data } = await axios.get<Product[]>(`${BASE_URL}/products`);
  return data;
}

/* ── Fetch all categories ── */
export async function fetchCategories(): Promise<string[]> {
  const { data } = await axios.get<string[]>(`${BASE_URL}/products/categories`);
  return data;
}

/* ── Fetch products by category ── */
export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  const { data } = await axios.get<Product[]>(`${BASE_URL}/products/category/${category}`);
  return data;
}

export async function fetchProductById(id:any): Promise<Product> {
  const { data } = await axios.get<Product>(`${BASE_URL}/products/${id}`);
  return data;
}

