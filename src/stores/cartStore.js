import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    products: [],
  }),
  getters: {
    totalItems: (state) => {
      return state.products.reduce((acc, prod) => acc + prod.quantity, 0)
    },
    totalPrice: (state) => {
      return state.products.reduce((acc, prod) => acc + prod.price * prod.quantity, 0)
    },
    getProductsById: (state) => (productsId) => {
      return state.products.find((prod) => prod.id === productsId)
    },
    isProductInCart: (state) => (productId) => {
      return state.products.some((prod) => prod.id === productId)
    },
  },
  actions: {
    addProductToCart(product) {
      if (!product || !product.id) return
      const existingProduct = this.products.find((prod) => prod.id === product.id)
      if (existingProduct) {
        existingProduct.quantity += 1
      } else {
        this.products.push({ ...product, quantity: 1 })
      }
    },
    removeProductFromCart(productId) {
      this.products = this.products.filter((prod) => prod.id !== productId)
    },
    updateProductQuantity(productId, quantity) {
      const product = this.products.find((prod) => prod.id === productId)
      if (product) {
        product.quantity = quantity
        if (product.quantity <= 0) {
          this.removeProductFromCart(productId)
        }
      }
    },
    clearCart() {
      this.products = []
    },
  },
})
