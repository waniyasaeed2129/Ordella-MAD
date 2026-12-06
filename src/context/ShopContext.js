import React, { createContext, useContext, useState } from 'react';
import { products as initialProducts } from '../data/sampleData';

const ShopContext = createContext(null);
export function ShopProvider({ children }) {
  const [shop, setShop] = useState({ name: 'The Cozy Crumb', category: 'Home bakery', description: 'Small-batch bakes, made with love.', contact: '0300 1234567', logo: null, banner: null, font: 'Playfair Display' });
  const [products, setProducts] = useState(initialProducts.map((p, i) => ({ ...p, image: null, active: true })));
  const addProduct = (product) => setProducts(current => [{ ...product, id: `P-${Date.now()}`, active: true }, ...current]);
  const toggleProduct = (id) => setProducts(current => current.map(p => p.id === id ? { ...p, active: !p.active } : p));
  const updateShop = (updates) => setShop(current => ({ ...current, ...updates }));
  return <ShopContext.Provider value={{ shop, products, addProduct, toggleProduct, updateShop }}>{children}</ShopContext.Provider>;
}
export function useShop() {
  const value = useContext(ShopContext);
  if (!value) throw new Error('useShop must be used inside ShopProvider');
  return value;
}
