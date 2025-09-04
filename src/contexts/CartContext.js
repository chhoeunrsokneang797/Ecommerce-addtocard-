import React, { createContext, useState, useEffect } from "react";
// create context
export const CartContext = createContext();
const CartProvider = ({ children }) => {
  // cart state
  const [cart, setCart] = useState([]);
  // item amount state
  const [itemAmount, setItemAmount] = useState(0);
  //add to cart

  // total price state
  const [total , setTotal] = useState(0);
  useEffect(() => {
    const total = cart.reduce((accumulator, itemAmount) => {
      return accumulator + itemAmount.price * itemAmount.amount;
    },0);
    setTotal(total);
  })

  const addToCart = (product, id) => {
    const newItem = { ...product, amount: 1 };
    // console.log(newItem);
    // console.log(`${product.title}added to cart`);

    // check if the item is already in cart
    const CartItem = cart.find((item) => {
      return item.id === id;
    });
    // if carrt item is already in cart
    if (CartItem) {
      const newCart = [...cart].map((item) => {
        if (item.id === id) {
          return { ...item, amount: item.amount + 1 };
        } else {
          return item;
        }
      });
      setCart(newCart);
    } else {
      setCart([...cart, newItem]);
    }
  };
  //  console.log(cart)

  /// remove from cart
  const removeFromCart = (id) => {
    const newCart = cart.filter((item) => {
      return item.id !== id;
    });
    setCart(newCart);
  };

  // clear all cart
  const clearCart = () => {
    setCart([]);
  };

  // increment amount
  const increaseAmount = (id) => {
    const cartItem = cart.find((item) => item.id === id);
    addToCart(cartItem, id);
    // console.log(`item ${id}amount increase`);
  };
  // decrement amount
  const decreaseAmount = (id) => {
    const cartItem = cart.find((item) => {
      return item.id === id;
    });
    if (cartItem) {
      const newCart = cart.map((item) => {
        if (item.id === id) {
          return { ...item, amount: cartItem.amount - 1 };
        } else {
          return item;
        }
      });
      setCart(newCart);
    } else {
      if (cartItem.amount < 2) {
        removeFromCart(id);
      }
    }
  };

  // update item amount
  useEffect(() =>{
    const amount = cart.reduce((accumulator,currentItem) =>{
      return accumulator + currentItem.amount;
    },0 );
    setItemAmount(amount);

  },[cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        increaseAmount,
        decreaseAmount,
        itemAmount,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
