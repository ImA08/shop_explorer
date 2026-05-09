import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchCart, addToCartApi, updateQuantityApi, removeFromCartApi, clearCartApi } from '../api/cartMock';
import type { Product, CartItem } from '../types';

export const useCart = () => {
  const queryClient = useQueryClient();

  const cartQuery = useQuery({
    queryKey: ['cart'],
    queryFn: fetchCart,
  });

  // ─── ADD TO CART (with optimistic update) ─────────────────────────────────
  const addToCartMutation = useMutation({
    mutationFn: addToCartApi,
    onMutate: async (newProduct: Product) => {
      await queryClient.cancelQueries({ queryKey: ['cart'] });
      const previousCart = queryClient.getQueryData<CartItem[]>(['cart']);
      queryClient.setQueryData<CartItem[]>(['cart'], (old = []) => {
        const existing = old.find(item => item.id === newProduct.id);
        if (existing) {
          return old.map(item => item.id === newProduct.id ? { ...item, quantity: item.quantity + 1 } : item);
        }
        return [...old, { ...newProduct, quantity: 1 }];
      });
      return { previousCart };
    },
    onError: (err, newProduct, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(['cart'], context.previousCart);
      }
      alert(`Failed to add "${newProduct.title}" to cart. Please try again.`);
      console.error(err);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });

  // ─── UPDATE QUANTITY (with optimistic update) ──────────────────────────────
  const updateQtyMutation = useMutation({
    mutationFn: updateQuantityApi,
    onMutate: async ({ id, quantity }) => {
      await queryClient.cancelQueries({ queryKey: ['cart'] });
      const previousCart = queryClient.getQueryData<CartItem[]>(['cart']);
      queryClient.setQueryData<CartItem[]>(['cart'], (old = []) =>
        old.map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)
      );
      return { previousCart };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(['cart'], context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });

  // ─── REMOVE ITEM (with optimistic update) ─────────────────────────────────
  const removeItemMutation = useMutation({
    mutationFn: removeFromCartApi,
    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: ['cart'] });
      const previousCart = queryClient.getQueryData<CartItem[]>(['cart']);
      queryClient.setQueryData<CartItem[]>(['cart'], (old = []) =>
        old.filter(item => item.id !== id)
      );
      return { previousCart };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(['cart'], context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });

  // ─── CLEAR CART ───────────────────────────────────────────────────────────
  const clearCartMutation = useMutation({
    mutationFn: clearCartApi,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['cart'] });
      const previousCart = queryClient.getQueryData<CartItem[]>(['cart']);
      queryClient.setQueryData<CartItem[]>(['cart'], []);
      return { previousCart };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(['cart'], context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });

  const cart = cartQuery.data || [];
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return {
    cart,
    isLoading: cartQuery.isLoading,
    totalItems,
    subtotal,
    addToCart: addToCartMutation.mutate,
    isAddingToCart: addToCartMutation.isPending,
    updateQty: updateQtyMutation.mutate,
    removeItem: removeItemMutation.mutate,
    clearCart: clearCartMutation.mutate,
  };
};