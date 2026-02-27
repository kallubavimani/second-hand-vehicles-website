import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [bookedItems, setBookedItems] = useState([]);

  const addToCart = (vehicle) => {
    if (!cartItems.find(item => item.id === vehicle.id)) {
      setCartItems([...cartItems, vehicle]);
      alert(`${vehicle.brand} added to cart!`);
    } else {
      alert(`${vehicle.brand} is already in the cart.`);
    }
  };

  const bookNow = (vehicle) => {
    if (!bookedItems.find(item => item.id === vehicle.id)) {
      setBookedItems([...bookedItems, vehicle]);
      alert(`${vehicle.brand} booked successfully!`);
    } else {
      alert(`${vehicle.brand} is already booked.`);
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, bookedItems, addToCart, bookNow }}>
      {children}
    </CartContext.Provider>
  );
};
