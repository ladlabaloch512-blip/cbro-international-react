import { createContext, useContext, useEffect, useState } from 'react'

// Basket context, reproduced exactly from the original bundle
// (context `cu`, provider `Gp`, storage key "cb16-basket").
const BasketContext = createContext(null)

export const useBasket = () => useContext(BasketContext)

const STORAGE_KEY = 'cb16-basket'

export function BasketProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = (product, qty = 1) =>
    setItems((prev) =>
      prev.find((item) => item.id === product.id)
        ? prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + qty } : item,
          )
        : [
            ...prev,
            {
              id: product.id,
              name: product.name,
              category: product.category,
              image: product.image,
              qty,
            },
          ],
    )

  const setQty = (id, qty) =>
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, qty) } : item)),
    )

  const remove = (id) => setItems((prev) => prev.filter((item) => item.id !== id))

  const clear = () => setItems([])

  const count = items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <BasketContext.Provider value={{ items, add, setQty, remove, clear, count }}>
      {children}
    </BasketContext.Provider>
  )
}
