import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * Cheese interface definition
 * Represents a cheese product in the store
 */
export interface Cheese {
  id: number
  name: string
  region: string
  description: string
  tags: string[]
  price?: number
  imageUrl?: string
}

/**
 * Cheese Store
 *
 * Manages cheese products state including catalog, favorites, and cart.
 * Provides actions for adding/removing items and managing user selections.
 */
export const useCheeseStore = defineStore('cheese', () => {
  const catalog = ref<Cheese[]>([
    {
      id: 1,
      name: 'Allgäuer Emmentaler',
      region: 'Bayern',
      description: 'Mild-nussiger Käse mit charakteristischen Löchern. Perfekt für Käsefondue.',
      tags: ['Mild', 'Nussig', 'Traditionell'],
      price: 12.99
    },
    {
      id: 2,
      name: 'Harzer Käse',
      region: 'Harz',
      description: 'Würziger Sauermilchkäse mit niedrigem Fettgehalt. Ein echter Klassiker.',
      tags: ['Würzig', 'Proteinreich', 'Regional'],
      price: 8.99
    },
    {
      id: 3,
      name: 'Bergkäse',
      region: 'Alpenregion',
      description: 'Aromatischer Hartkäse mit langer Reifezeit. Ideal zum Hobeln über Pasta.',
      tags: ['Aromatisch', 'Hart', 'Premium'],
      price: 15.99
    }
  ])

  const favorites = ref<number[]>([])
  const cart = ref<Map<number, number>>(new Map())

  /**
   * Get all cheeses from catalog
   * @returns Array of all cheese products
   */
  const getAllCheeses = (): Cheese[] => {
    return catalog.value
  }

  /**
   * Get a specific cheese by ID
   * @param id - The cheese ID to find
   * @returns The cheese object or undefined if not found
   */
  const getCheeseById = (id: number): Cheese | undefined => {
    return catalog.value.find((cheese) => cheese.id === id)
  }

  /**
   * Toggle a cheese in favorites list
   * @param id - The cheese ID to toggle
   */
  const toggleFavorite = (id: number): void => {
    const index = favorites.value.indexOf(id)
    if (index > -1) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push(id)
    }
  }

  /**
   * Check if a cheese is favorited
   * @param id - The cheese ID to check
   * @returns True if cheese is in favorites
   */
  const isFavorite = (id: number): boolean => {
    return favorites.value.includes(id)
  }

  /**
   * Add a cheese to cart or increase quantity
   * @param id - The cheese ID to add
   * @param quantity - Quantity to add (default: 1)
   */
  const addToCart = (id: number, quantity = 1): void => {
    const currentQuantity = cart.value.get(id) ?? 0
    cart.value.set(id, currentQuantity + quantity)
  }

  /**
   * Remove a cheese from cart or decrease quantity
   * @param id - The cheese ID to remove
   * @param quantity - Quantity to remove (default: 1)
   */
  const removeFromCart = (id: number, quantity = 1): void => {
    const currentQuantity = cart.value.get(id) ?? 0
    const newQuantity = currentQuantity - quantity

    if (newQuantity <= 0) {
      cart.value.delete(id)
    } else {
      cart.value.set(id, newQuantity)
    }
  }

  /**
   * Clear all items from cart
   */
  const clearCart = (): void => {
    cart.value.clear()
  }

  /**
   * Get cart items count
   * @returns Total number of items in cart
   */
  const getCartItemsCount = (): number => {
    return Array.from(cart.value.values()).reduce((sum, qty) => sum + qty, 0)
  }

  /**
   * Get cart total price
   * @returns Total price of all items in cart
   */
  const getCartTotal = (): number => {
    let total = 0
    cart.value.forEach((quantity, cheeseId) => {
      const cheese = getCheeseById(cheeseId)
      if (cheese?.price) {
        total += cheese.price * quantity
      }
    })
    return total
  }

  return {
    catalog,
    favorites,
    cart,
    getAllCheeses,
    getCheeseById,
    toggleFavorite,
    isFavorite,
    addToCart,
    removeFromCart,
    clearCart,
    getCartItemsCount,
    getCartTotal
  }
})
