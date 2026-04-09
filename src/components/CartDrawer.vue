<template>
  <Teleport to="body">
    <div 
      v-if="isOpen" 
      class="fixed inset-0 z-50 bg-[#1A1A1A]/10 backdrop-blur-md"
      @click="$emit('close')"
    >
      <div 
        class="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-[-20px_0_50px_rgba(0,0,0,0.05)] flex flex-col border-l border-neutral-100"
        @click.stop
      >
        <div class="p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
          <div class="flex items-center gap-3">
            <div class="w-1 h-5 bg-[#FF4500]"></div>
            <h2 class="text-neutral-900 text-lg font-black uppercase tracking-tighter italic font-['Anton']">
              Shopping Bag <span class="text-[#FF4500] ml-1 font-['Manrope']">({{ cartCount }})</span>
            </h2>
          </div>
          <button @click="$emit('close')" class="text-neutral-400 hover:text-neutral-900 transition-colors text-3xl font-light">&times;</button>
        </div>

        <div class="flex-1 overflow-y-auto p-6">
          <div v-if="cartItems.length === 0" class="text-center py-20">
            <div class="text-[#FF4500]/20 text-6xl mb-4 font-black font-['Anton']">EMPTY</div>
            <p class="text-neutral-400 text-xs font-bold uppercase tracking-widest font-['Manrope']">No items found in system</p>
          </div>
          <CartItem v-for="item in cartItems" :key="item.id" :item="item" />
        </div>

        <div v-if="cartItems.length > 0" class="p-8 border-t border-neutral-100 bg-neutral-50/30">
          <div class="flex justify-between items-end mb-6">
            <span class="text-neutral-400 text-[10px] font-bold uppercase tracking-[0.2em] font-['Bebas_Neue'] tracking-wide">Total Balance</span>
            <span class="text-neutral-900 text-3xl font-black tracking-tighter font-['Bebas_Neue']">
              <span class="text-sm text-[#FF4500] mr-1 font-['Manrope']">$</span>{{ cartTotal.toFixed(2) }}
            </span>
          </div>
          
          <button
            @click="checkout"
            class="group/btn relative w-full h-14 overflow-hidden border border-neutral-900 transition-all duration-300 hover:border-[#FF4500]"
          >
            <div class="absolute inset-0 bg-[#FF4500] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out"></div>
            <span class="relative z-10 text-neutral-900 text-xs font-black uppercase tracking-[0.3em] group-hover/btn:text-white transition-colors duration-300 font-['Bebas_Neue']">
              Process Checkout
            </span>
          </button>
          
          <p class="text-[9px] text-neutral-400 text-center mt-4 uppercase tracking-widest font-['Manrope']">
            Secure Encrypted Transaction
          </p>
        </div>
      </div>
    </div>
  </Teleport>

  <CheckoutModal 
    v-if="showCheckoutModal" 
    @close="showCheckoutModal = false"
  />
</template>

<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useCartStore } from '../stores/cartStore';
import CartItem from './CartItem.vue';
import CheckoutModal from './CheckoutModal.vue';

const cartStore = useCartStore();
const { cartCount, cartTotal, cartItems } = storeToRefs(cartStore);
const showCheckoutModal = ref(false);

const props = defineProps(['isOpen']);
const emit = defineEmits(['close']);

const checkout = () => {
  showCheckoutModal.value = true;
  cartStore.checkout();
  emit('close');
};
</script>