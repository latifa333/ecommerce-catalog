import { defineStore } from 'pinia';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    checkoutComplete: false,
  }),

  getters: {
    cartCount: (state) => {
      return state.items.reduce((sum, item) => sum + item.quantity, 0);
    },

    cartTotal: (state) => {
      return state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    cartItems: (state) => state.items,
  },

  actions: {
    addToCart(product) {
      const existing = this.items.find(item => item.id === product.id);
      if (existing) {
        existing.quantity++;
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }
      this.saveToLocalStorage();
    },

    removeFromCart(productId) {
      this.items = this.items.filter(item => item.id !== productId);
      this.saveToLocalStorage();
    },

    updateQuantity(productId, quantity) {
      const item = this.items.find(item => item.id === productId);
      if (item && quantity > 0) {
        item.quantity = quantity;
      } else if (quantity === 0) {
        this.removeFromCart(productId);
      }
      this.saveToLocalStorage();
    },

    clearCart() {
      this.items = [];
      this.saveToLocalStorage();
    },

    checkout() {
      this.checkoutComplete = true;
      this.clearCart();
      setTimeout(() => {
        this.checkoutComplete = false;
      }, 3000);
    },

    loadFromLocalStorage() {
      const saved = localStorage.getItem('ecommerce-cart');
      if (saved) {
        this.items = JSON.parse(saved);
      }
    },

    saveToLocalStorage() {
      localStorage.setItem('ecommerce-cart', JSON.stringify(this.items));
    },
  },
});