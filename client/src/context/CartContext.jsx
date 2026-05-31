import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext, api } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  // Sync and fetch cart when user logging state changes
  useEffect(() => {
    if (user && user.role !== 'admin') {
      fetchCart();
    } else {
      setCartItems([]);
      setCartTotal(0);
      setCartCount(0);
    }
  }, [user]);

  // Compute total amount and badge count whenever items list updates
  useEffect(() => {
    let total = 0;
    let count = 0;
    cartItems.forEach((item) => {
      if (item.productId) {
        total += item.productId.price * item.quantity;
        count += item.quantity;
      }
    });
    setCartTotal(Math.round(total * 100) / 100);
    setCartCount(count);
  }, [cartItems]);

  // Fetch cart items from API
  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await api.get('/cart');
      setCartItems(res.data.data);
    } catch (error) {
      console.error('Error fetching cart:', error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  // Add item to cart
  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      return { success: false, error: 'Please login to add items to cart' };
    }
    try {
      const res = await api.post('/cart', { productId, quantity });
      setCartItems(res.data.data);
      return { success: true };
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Error adding to cart';
      return { success: false, error: errMsg };
    }
  };

  // Update quantity in cart
  const updateQuantity = async (cartId, quantity) => {
    try {
      const res = await api.put(`/cart/${cartId}`, { quantity });
      setCartItems(res.data.data);
      return { success: true };
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Error updating cart quantity';
      return { success: false, error: errMsg };
    }
  };

  // Remove item from cart
  const removeFromCart = async (cartId) => {
    try {
      const res = await api.delete(`/cart/${cartId}`);
      setCartItems(res.data.data);
      return { success: true };
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Error removing item from cart';
      return { success: false, error: errMsg };
    }
  };

  // Clear cart states locally
  const clearCart = () => {
    setCartItems([]);
    setCartTotal(0);
    setCartCount(0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        cartTotal,
        cartCount,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
