import type{ Product, Category } from '../types';

const BASE_URL = 'https://api.escuelajs.co/api/v1';

export const fetchProducts = async (title?: string, categoryId?: number): Promise<Product[]> => {
  const params = new URLSearchParams();
  if (title) params.append('title', title);
  if (categoryId) params.append('categoryId', categoryId.toString());
  
  const res = await fetch(`${BASE_URL}/products?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
};

export const fetchProductById = async (id: string): Promise<Product> => {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
};

export const fetchCategories = async (): Promise<Category[]> => {
  const res = await fetch(`${BASE_URL}/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
};