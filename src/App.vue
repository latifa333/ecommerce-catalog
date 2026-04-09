<template>
  <div class="min-h-screen bg-[#fafafa]">
    <header class="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-neutral-100">
      <div class="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
        <h1 class="text-2xl font-black uppercase tracking-tighter italic text-neutral-900 font-['Anton']">
          Shop<span class="text-[#FF4500]">Now</span>
        </h1>
        
        <button 
          @click="cartOpen = true"
          class="group relative px-6 py-2 border border-neutral-900 overflow-hidden transition-all hover:border-[#FF4500]"
        >
          <div class="absolute inset-0 bg-[#FF4500] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          
          <div class="relative z-10 flex items-center gap-2">
            <span class="text-xs font-black uppercase tracking-widest text-neutral-900 group-hover:text-white transition-colors font-['Bebas_Neue']">
              Inventory Cart
            </span>
            <span v-if="cartCount > 0" class="flex items-center justify-center w-5 h-5 bg-[#FF4500] text-white text-[10px] font-bold group-hover:bg-white group-hover:text-[#FF4500] transition-colors font-['Manrope']">
              {{ cartCount }}
            </span>
          </div>
        </button>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 py-12">
      <div class="flex flex-col lg:flex-row gap-12">
        <div class="lg:w-72">
          <FilterSidebar />
        </div>
        
        <div class="flex-1">
          <div class="mb-8 flex items-center justify-between border-b border-neutral-100 pb-4">
            <h2 class="text-neutral-400 text-[10px] font-bold uppercase tracking-[0.4em] font-['Bebas_Neue'] tracking-wide">Available Units</h2>
            <div class="h-[1px] flex-grow mx-8 bg-neutral-100"></div>
          </div>
          
          <ProductGrid :products="filteredProducts" @add-to-cart="addToCart" />
        </div>
      </div>
    </main>

    <CartDrawer :is-open="cartOpen" @close="cartOpen = false" />
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useProductStore } from './stores/productStore';
import { useCartStore } from './stores/cartStore';
import FilterSidebar from './components/FilterSidebar.vue';
import ProductGrid from './components/ProductGrid.vue';
import CartDrawer from './components/CartDrawer.vue';

const productStore = useProductStore();
const cartStore = useCartStore();
const { filteredProducts } = storeToRefs(productStore);
const { cartCount } = storeToRefs(cartStore);

const cartOpen = ref(false);

const addToCart = (product) => {
  cartStore.addToCart(product);
};

cartStore.loadFromLocalStorage();
</script>