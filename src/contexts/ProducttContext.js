import React, { createContext, useState, useEffect } from "react";

// create context
export const ProducttContext = createContext();
const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  // fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      const respones = await fetch("https://fakestoreapi.com/products");
      const data = await respones.json();
      setProducts(data);
      // console.log(data);
    };
    fetchProducts();
  });
  return <ProducttContext.Provider value={{products}}>{children}</ProducttContext.Provider>;
};

export default ProductProvider;
