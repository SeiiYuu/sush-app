import { createContext, useContext, useEffect, useState } from 'react'

export const DELIVERY_FEE = 49

const CartContext = createContext(null)

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage unavailable, the cart just won't persist
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => load('sushae-cart', []))
  const [order, setOrder] = useState(() => load('sushae-order', null))

  useEffect(() => save('sushae-cart', items), [items])
  useEffect(() => save('sushae-order', order), [order])

  const addItem = (item) =>
    setItems((prev) => [...prev, { ...item, uid: Date.now() + Math.random() }])
  const removeItem = (uid) =>
    setItems((prev) => prev.filter((i) => i.uid !== uid))
  const placeOrder = (total) => {
    setOrder({ items, total, number: Math.floor(1000 + Math.random() * 9000) })
    setItems([])
  }

  const subtotal = items.reduce((sum, i) => sum + i.price, 0)

  return (
    <CartContext.Provider value={{ items, order, addItem, removeItem, placeOrder, subtotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)