import { defineStore } from 'pinia';
import { products } from '../data/products';

export const useProductStore = defineStore('product', {
  state: () => ({
    products: products,
    selectedCategory: 'All',
    priceRange: 250,
    searchQuery: '',
  }),

  getters: {
    categories: (state) => {
      const cats = ['All', ...new Set(state.products.map(p => p.category))];
      return cats;
    },

    filteredProducts: (state) => {
      let filtered = state.products;

      if (state.selectedCategory !== 'All') {
        filtered = filtered.filter(p => p.category === state.selectedCategory);
      }

      filtered = filtered.filter(p => p.price <= state.priceRange);

      if (state.searchQuery) {
        filtered = filtered.filter(p => 
          p.name.toLowerCase().includes(state.searchQuery.toLowerCase())
        );
      }

      return filtered;
    },
  },

  actions: {
    setCategory(category) {
      this.selectedCategory = category;
    },

    setPriceRange(range) {
      this.priceRange = range;
    },

    setSearchQuery(query) {
      this.searchQuery = query;
    },

    resetFilters() {
      this.selectedCategory = 'All';
      this.priceRange = 250;
      this.searchQuery = '';
    },
  },
});