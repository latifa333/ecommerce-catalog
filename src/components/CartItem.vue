<template>
  <div class="flex gap-4 py-4 border-b border-neutral-100 group">
    <img :src="item.image" :alt="item.name" class="w-20 h-20 object-cover rounded-none border border-neutral-100" />
    
    <div class="flex-1">
      <h4 class="text-neutral-900 font-black uppercase tracking-tighter text-sm mb-1 italic font-['Anton']">
        {{ item.name }}
      </h4>
      
      <p class="text-[#FF4500] text-sm font-bold tracking-tight font-['Manrope']">${{ item.price }}</p>
      
      <div class="flex items-center gap-2 mt-3">
        <div class="flex items-center border border-neutral-200">
          <button
            @click="updateQuantity(item.id, item.quantity - 1)"
            class="w-8 h-8 flex items-center justify-center text-neutral-500 hover:bg-[#FF4500] hover:text-white transition-colors"
          >
            <span class="text-lg leading-none font-['Manrope']">-</span>
          </button>
          
          <span class="text-neutral-900 font-bold text-xs w-8 text-center bg-neutral-50 h-8 flex items-center justify-center border-x border-neutral-200 font-['Manrope']">
            {{ item.quantity }}
          </span>
          
          <button
            @click="updateQuantity(item.id, item.quantity + 1)"
            class="w-8 h-8 flex items-center justify-center text-neutral-500 hover:bg-[#FF4500] hover:text-white transition-colors"
          >
            <span class="text-lg leading-none font-['Manrope']">+</span>
          </button>
        </div>

        <button
          @click="removeItem(item.id)"
          class="ml-auto text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-[#FF4500] transition-colors font-['Bebas_Neue']"
        >
          Remove Item
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cartStore';

const props = defineProps(['item']);
const cartStore = useCartStore();

const updateQuantity = (id, qty) => {
  cartStore.updateQuantity(id, qty);
};

const removeItem = (id) => {
  cartStore.removeFromCart(id);
};
</script>