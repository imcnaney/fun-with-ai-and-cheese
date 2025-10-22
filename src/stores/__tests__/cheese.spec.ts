/**
 * Unit tests for cheese store
 *
 * Tests all store actions, getters, and state management functionality
 * for the cheese catalog, favorites, and shopping cart.
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCheeseStore } from '../cheese'

describe('Cheese Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('Initial State', () => {
    it('should have a catalog with 3 cheeses', () => {
      const store = useCheeseStore()
      expect(store.catalog).toHaveLength(3)
    })

    it('should have empty favorites initially', () => {
      const store = useCheeseStore()
      expect(store.favorites).toHaveLength(0)
    })

    it('should have empty cart initially', () => {
      const store = useCheeseStore()
      expect(store.cart.size).toBe(0)
    })

    it('should have properly structured cheese objects in catalog', () => {
      const store = useCheeseStore()
      store.catalog.forEach((cheese) => {
        expect(cheese).toHaveProperty('id')
        expect(cheese).toHaveProperty('name')
        expect(cheese).toHaveProperty('region')
        expect(cheese).toHaveProperty('description')
        expect(cheese).toHaveProperty('tags')
        expect(cheese).toHaveProperty('price')
        expect(Array.isArray(cheese.tags)).toBe(true)
        expect(typeof cheese.price).toBe('number')
      })
    })
  })

  describe('getAllCheeses', () => {
    it('should return all cheeses from catalog', () => {
      const store = useCheeseStore()
      const cheeses = store.getAllCheeses()

      expect(cheeses).toHaveLength(3)
      expect(cheeses).toEqual(store.catalog)
    })
  })

  describe('getCheeseById', () => {
    it('should return the correct cheese when ID exists', () => {
      const store = useCheeseStore()
      const cheese = store.getCheeseById(1)

      expect(cheese).toBeTruthy()
      expect(cheese?.id).toBe(1)
      expect(cheese?.name).toBe('Allgäuer Emmentaler')
    })

    it('should return undefined when ID does not exist', () => {
      const store = useCheeseStore()
      const cheese = store.getCheeseById(999)

      expect(cheese).toBeUndefined()
    })

    it('should return cheese with all expected properties', () => {
      const store = useCheeseStore()
      const cheese = store.getCheeseById(2)

      expect(cheese).toBeTruthy()
      expect(cheese?.name).toBe('Harzer Käse')
      expect(cheese?.region).toBe('Harz')
      expect(cheese?.tags).toContain('Würzig')
      expect(cheese?.price).toBe(8.99)
    })
  })

  describe('Favorites Management', () => {
    it('should add cheese to favorites when toggled', () => {
      const store = useCheeseStore()

      store.toggleFavorite(1)
      expect(store.favorites).toContain(1)
      expect(store.favorites).toHaveLength(1)
    })

    it('should remove cheese from favorites when toggled again', () => {
      const store = useCheeseStore()

      store.toggleFavorite(1)
      expect(store.favorites).toContain(1)

      store.toggleFavorite(1)
      expect(store.favorites).not.toContain(1)
      expect(store.favorites).toHaveLength(0)
    })

    it('should handle multiple favorites', () => {
      const store = useCheeseStore()

      store.toggleFavorite(1)
      store.toggleFavorite(2)
      store.toggleFavorite(3)

      expect(store.favorites).toHaveLength(3)
      expect(store.favorites).toContain(1)
      expect(store.favorites).toContain(2)
      expect(store.favorites).toContain(3)
    })

    it('should correctly report if cheese is favorited', () => {
      const store = useCheeseStore()

      expect(store.isFavorite(1)).toBe(false)

      store.toggleFavorite(1)
      expect(store.isFavorite(1)).toBe(true)

      store.toggleFavorite(1)
      expect(store.isFavorite(1)).toBe(false)
    })
  })

  describe('Cart Management', () => {
    it('should add cheese to cart', () => {
      const store = useCheeseStore()

      store.addToCart(1)
      expect(store.cart.get(1)).toBe(1)
    })

    it('should add multiple quantities of same cheese', () => {
      const store = useCheeseStore()

      store.addToCart(1, 3)
      expect(store.cart.get(1)).toBe(3)
    })

    it('should increment quantity when adding existing cheese', () => {
      const store = useCheeseStore()

      store.addToCart(1, 2)
      store.addToCart(1, 3)
      expect(store.cart.get(1)).toBe(5)
    })

    it('should handle multiple different cheeses in cart', () => {
      const store = useCheeseStore()

      store.addToCart(1, 2)
      store.addToCart(2, 1)
      store.addToCart(3, 4)

      expect(store.cart.size).toBe(3)
      expect(store.cart.get(1)).toBe(2)
      expect(store.cart.get(2)).toBe(1)
      expect(store.cart.get(3)).toBe(4)
    })

    it('should remove cheese from cart', () => {
      const store = useCheeseStore()

      store.addToCart(1, 5)
      store.removeFromCart(1, 2)
      expect(store.cart.get(1)).toBe(3)
    })

    it('should delete cheese from cart when quantity reaches zero', () => {
      const store = useCheeseStore()

      store.addToCart(1, 3)
      store.removeFromCart(1, 3)
      expect(store.cart.has(1)).toBe(false)
    })

    it('should delete cheese from cart when removing more than available', () => {
      const store = useCheeseStore()

      store.addToCart(1, 2)
      store.removeFromCart(1, 5)
      expect(store.cart.has(1)).toBe(false)
    })

    it('should clear all items from cart', () => {
      const store = useCheeseStore()

      store.addToCart(1, 2)
      store.addToCart(2, 3)
      store.addToCart(3, 1)

      expect(store.cart.size).toBe(3)

      store.clearCart()
      expect(store.cart.size).toBe(0)
    })
  })

  describe('Cart Calculations', () => {
    it('should calculate correct cart items count for single item', () => {
      const store = useCheeseStore()

      store.addToCart(1, 3)
      expect(store.getCartItemsCount()).toBe(3)
    })

    it('should calculate correct cart items count for multiple items', () => {
      const store = useCheeseStore()

      store.addToCart(1, 2)
      store.addToCart(2, 3)
      store.addToCart(3, 1)

      expect(store.getCartItemsCount()).toBe(6)
    })

    it('should return 0 for empty cart items count', () => {
      const store = useCheeseStore()
      expect(store.getCartItemsCount()).toBe(0)
    })

    it('should calculate correct cart total for single item', () => {
      const store = useCheeseStore()

      store.addToCart(1, 2) // Allgäuer Emmentaler: 12.99 each
      expect(store.getCartTotal()).toBe(25.98)
    })

    it('should calculate correct cart total for multiple items', () => {
      const store = useCheeseStore()

      store.addToCart(1, 2) // Allgäuer Emmentaler: 12.99 * 2 = 25.98
      store.addToCart(2, 1) // Harzer Käse: 8.99 * 1 = 8.99
      store.addToCart(3, 1) // Bergkäse: 15.99 * 1 = 15.99

      expect(store.getCartTotal()).toBe(50.96)
    })

    it('should return 0 for empty cart total', () => {
      const store = useCheeseStore()
      expect(store.getCartTotal()).toBe(0)
    })

    it('should update cart total after removing items', () => {
      const store = useCheeseStore()

      store.addToCart(1, 3) // 12.99 * 3 = 38.97
      expect(store.getCartTotal()).toBe(38.97)

      store.removeFromCart(1, 1) // 12.99 * 2 = 25.98
      expect(store.getCartTotal()).toBe(25.98)
    })
  })

  describe('Edge Cases', () => {
    it('should handle removing from empty cart gracefully', () => {
      const store = useCheeseStore()

      expect(() => store.removeFromCart(1)).not.toThrow()
      expect(store.cart.has(1)).toBe(false)
    })

    it('should handle toggling favorites multiple times', () => {
      const store = useCheeseStore()

      store.toggleFavorite(1)
      store.toggleFavorite(1)
      store.toggleFavorite(1)

      expect(store.favorites).toContain(1)
      expect(store.favorites).toHaveLength(1)
    })

    it('should handle adding zero quantity to cart', () => {
      const store = useCheeseStore()

      store.addToCart(1, 0)
      expect(store.cart.get(1)).toBe(0)
    })
  })
})
