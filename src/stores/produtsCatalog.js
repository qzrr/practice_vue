import { defineStore } from 'pinia'
import rawProducts from '@/api/products.json'

export const useProductCatalogStore = defineStore('productsCatalog', {
  state: () => ({
    products: [],
    isLoading: false,
    error: null,
    searchQuery: '',
    selectedCountry: 'all',
  }),
  getters: {
    getProductById: (state) => (productId) => {
      return state.products.find((product) => product.id === productId)
    },
    filteredAndSearchProducts: (state) => {
      let filteredProducts = state.products

      if (state.selectedCountry !== 'all') {
        filteredProducts = filteredProducts.filter((product) => {
          return product.country.toLowerCase() === state.selectedCountry.toLowerCase()
        })
      }
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase()
        filteredProducts = filteredProducts.filter((product) =>
          product.title.toLowerCase().includes(query),
        )
      }
      return filteredProducts
    },
  },
  actions: {
    loadProducts() {
      this.isLoading = true
      this.error = null
      try {
        this.products = rawProducts
      } catch (err) {
        console.error(err)
        this.error = 'Failed to load products.'
      } finally {
        this.isLoading = false
      }
    },
    setSearchQuery(query) {
      this.searchQuery = query
    },
    setSelectedCountry(country) {
      this.selectedCountry = country
    },
  },
})
