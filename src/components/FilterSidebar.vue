<template>
  <div class="bg-white p-6 border-l border-neutral-100 sticky top-24 h-fit shadow-sm">
    <div class="flex items-center gap-3 mb-8">
      <div class="w-1.5 h-6 bg-[#FF4500]"></div>
      <h3 class="text-neutral-900 font-black uppercase tracking-tighter text-sm font-['Anton']">Filter Options</h3>
    </div>
    
    <div class="mb-8 relative group">
      <label class="text-neutral-400 text-[10px] font-bold uppercase tracking-tight block mb-2 font-['Bebas_Neue'] tracking-wide">Search Catalog</label>
      <div class="relative">
        <input
          v-model="search"
          type="text"
          placeholder="ENTER KEYWORD..."
          class="w-full px-4 py-3 bg-neutral-50 border border-neutral-100 rounded-none text-neutral-900 text-xs font-bold placeholder:text-neutral-300 focus:border-[#FF4500] focus:bg-white focus:outline-none transition-all font-['Manrope']"
        />
        <div class="absolute bottom-0 right-0 w-1.5 h-1.5 bg-neutral-200 group-focus-within:bg-[#FF4500] transition-colors"></div>
      </div>
    </div>

    <div class="mb-8">
      <label class="text-neutral-400 text-[10px] font-bold uppercase tracking-tight block mb-4 font-['Bebas_Neue'] tracking-wide">Category Class</label>
      <div class="flex flex-col gap-1">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="selectCategory(cat)"
          :class="[
            'group relative w-full text-left px-4 py-2.5 transition-all duration-300 border-l-2 font-[\'Manrope\']',
            selectedCategory === cat 
              ? 'bg-[#FF4500]/5 border-[#FF4500] text-[#FF4500] font-black' 
              : 'border-transparent text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 font-extrabold'
          ]"
        >
          <span class="text-[11px] uppercase tracking-tighter font-['Bebas_Neue'] tracking-wide">{{ cat }}</span>
          <span v-if="selectedCategory === cat" class="absolute right-4 top-1/2 -translate-y-1/2 w-1 h-1 bg-[#FF4500] rounded-full"></span>
        </button>
      </div>
    </div>

    <div class="mb-10">
      <div class="flex justify-between items-end mb-4">
        <label class="text-neutral-400 text-[10px] font-bold uppercase tracking-tight font-['Bebas_Neue'] tracking-wide">Max Price</label>
        <span class="text-[#FF4500] font-black text-xl leading-none font-['Bebas_Neue'] tracking-wide">${{ priceRange }}</span>
      </div>
      <input
        v-model.number="price"
        type="range"
        min="0"
        max="250"
        step="10"
        class="w-full h-1 bg-neutral-100 appearance-none cursor-pointer accent-[#FF4500]"
      />
      <div class="flex justify-between mt-2 font-bold text-[10px] text-neutral-300 font-['Manrope']">
        <span>$0</span>
        <span>$250</span>
      </div>
    </div>

    <button
      @click="reset"
      class="group/btn relative w-full h-10 px-6 overflow-hidden border border-[#1A1A1A]/20 transition-all hover:border-[#FF4500]"
    >
      <div class="absolute inset-0 bg-[#FF4500] translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300"></div>
      <span class="relative z-10 text-[#1A1A1A] group-hover/btn:text-white text-xs font-black uppercase tracking-widest transition-colors duration-300 font-['Bebas_Neue']">
        Reset Filters
      </span>
    </button>
  </div>
</template>
<script setup>
import { ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useProductStore } from '../stores/productStore';

const productStore = useProductStore();
const { categories, selectedCategory, priceRange, searchQuery } = storeToRefs(productStore);

const search = ref(searchQuery.value);
const price = ref(priceRange.value);

const selectCategory = (cat) => {
  productStore.setCategory(cat);
};

watch(search, (val) => {
  productStore.setSearchQuery(val);
});

watch(price, (val) => {
  productStore.setPriceRange(val);
});

const reset = () => {
  productStore.resetFilters();
  search.value = '';
  price.value = 250;
};
</script>