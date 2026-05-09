import type { CartItem, Product } from '../types';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// Retrieves cart from persistent storage
export const fetchCart = async (): Promise<CartItem[]> => {
  return JSON.parse(localStorage.getItem('cart') || '[]');
};

// Simulates an Add to Cart API call that can randomly fail
export const addToCartApi = async (product: Product): Promise<CartItem[]> => {
  await delay(600); // Simulate network latency
  
  // 10% chance to fail to demonstrate optimistic rollback
  if (Math.random() < 0.1) throw new Error("Mock API Failure: Server overloaded");

  const cart: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');
  const existing = cart.find(item => item.id === product.id);
  
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });

  localStorage.setItem('cart', JSON.stringify(cart));
  return cart;
};

// Update quantity of a cart item
export const updateQuantityApi = async ({ id, quantity }: { id: number; quantity: number }): Promise<CartItem[]> => {
  await delay(300);
  const cart: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');
  const updated = cart.map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item);
  localStorage.setItem('cart', JSON.stringify(updated));
  return updated;
};

// Remove a cart item
export const removeFromCartApi = async (id: number): Promise<CartItem[]> => {
  await delay(300);
  const cart: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');
  const updated = cart.filter(item => item.id !== id);
  localStorage.setItem('cart', JSON.stringify(updated));
  return updated;
};

// Clear entire cart
export const clearCartApi = async (): Promise<CartItem[]> => {
  await delay(200);
  localStorage.setItem('cart', '[]');
  return [];
};