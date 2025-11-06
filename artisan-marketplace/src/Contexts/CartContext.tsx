import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  artisan: {
    id: string;
    name: string;
    profileImage?: string;
  };
  inventory: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  isLoading: boolean;
  addItem: (product: Product, quantity?: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const API_BASE_URL = 'http://localhost:3001/api';

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Helper function to get auth token
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    };
  };

  // Helper to convert backend cart item to frontend CartItem
  const mapBackendCartItem = (backendItem: any): CartItem => {
    // Backend returns: { id, quantity, product_id, name, price, image }
    // We need to map it to our CartItem format
    // Note: Backend doesn't return all product fields, so we'll use what we have
    return {
      id: String(backendItem.product_id),
      title: backendItem.name || 'Product',
      price: parseFloat(backendItem.price),
      image: backendItem.image || '',
      description: '',
      category: '',
      artisan: {
        id: '',
        name: '',
      },
      inventory: 999, // Default since backend doesn't provide this
      quantity: backendItem.quantity,
    };
  };

  // Load cart items from backend
  const loadCart = async () => {
    if (!user?.id) {
      setItems([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/cart/${user.id}`, {
        headers: getAuthHeaders(),
      });

      if (response.ok) {
        const data = await response.json();
        const mappedItems = data.map(mapBackendCartItem);
        setItems(mappedItems);
      } else if (response.status === 404) {
        // Cart is empty
        setItems([]);
      } else {
        console.error('Failed to load cart');
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Load cart when user logs in or changes
  useEffect(() => {
    if (user?.id) {
      loadCart();
    } else {
      setItems([]);
    }
  }, [user?.id]);

  const addItem = async (product: Product, quantity = 1) => {
    if (!user?.id) {
      // If not logged in, just update local state (will be synced on login)
      setItems(prevItems => {
        const existingItem = prevItems.find(item => item.id === product.id);
        if (existingItem) {
          return prevItems.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          return [...prevItems, { ...product, quantity }];
        }
      });
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/cart/add`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          userId: parseInt(user.id),
          productId: parseInt(product.id),
          quantity: quantity,
        }),
      });

      if (response.ok) {
        // Reload cart from backend
        await loadCart();
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Failed to add item to cart');
      }
    } catch (error) {
      console.error('Error adding item to cart:', error);
      setItems(prevItems => {
        const existingItem = prevItems.find(item => item.id === product.id);
        if (existingItem) {
          return prevItems.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          return [...prevItems, { ...product, quantity }];
        }
      });
    }
  };

  const removeItem = async (productId: string) => {
    if (!user?.id) {
      setItems(prevItems => prevItems.filter(item => item.id !== productId));
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/cart/remove`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          userId: parseInt(user.id),
          productId: parseInt(productId),
        }),
      });

      if (response.ok) {
        await loadCart();
      } else {
        throw new Error('Failed to remove item from cart');
      }
    } catch (error) {
      console.error('Error removing item from cart:', error);
      setItems(prevItems => prevItems.filter(item => item.id !== productId));
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeItem(productId);
      return;
    }

    if (!user?.id) {
      setItems(prevItems =>
        prevItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
      return;
    }

    try {
      // For quantity update, we need to remove and re-add with new quantity
      const currentItem = items.find(item => item.id === productId);
      if (currentItem) {
        const quantityDiff = quantity - currentItem.quantity;
        if (quantityDiff !== 0) {
          // Remove current item
          await fetch(`${API_BASE_URL}/cart/remove`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
            body: JSON.stringify({
              userId: parseInt(user.id),
              productId: parseInt(productId),
            }),
          });
          
          // Add with new quantity
          await fetch(`${API_BASE_URL}/cart/add`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
              userId: parseInt(user.id),
              productId: parseInt(productId),
              quantity: quantity,
            }),
          });
          
          await loadCart();
        }
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
      setItems(prevItems =>
        prevItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      items,
      isLoading,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalPrice,
      getTotalItems,
      refreshCart: loadCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}