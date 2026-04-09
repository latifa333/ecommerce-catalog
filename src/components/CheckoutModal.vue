<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-[60] flex items-center justify-center bg-[#1A1A1A]/10 backdrop-blur-md" @click="$emit('close')">
      
      <div class="bg-white rounded-none max-w-md w-full p-10 text-center border-l-8 border-[#FF4500] shadow-2xl relative overflow-hidden" @click.stop>
        
        <div class="absolute -top-10 -right-10 w-32 h-32 bg-[#FF4500]/5 rounded-full"></div>

        <div class="w-20 h-20 mx-auto mb-6 bg-[#FF4500]/10 rounded-full flex items-center justify-center">
          <svg class="w-10 h-10 text-[#FF4500]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>

        <h3 class="text-neutral-900 text-3xl font-black uppercase tracking-tighter mb-3 italic font-['Anton']">
          Order Confirmed
        </h3>
        
        <p class="text-neutral-500 text-sm font-bold uppercase tracking-tight mb-8 font-['Manrope']">
          Thank you for your purchase. <br> Your order is now being processed.
        </p>

        <button
          @click="$emit('close')"
          class="group/btn relative w-full h-14 overflow-hidden border border-neutral-900 transition-all duration-300 hover:border-[#FF4500]"
        >
          <div class="absolute inset-0 bg-[#FF4500] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out"></div>
          <span class="relative z-10 text-neutral-900 text-xs font-black uppercase tracking-widest group-hover/btn:text-white transition-colors duration-300 font-['Bebas_Neue']">
            Continue Shopping
          </span>
        </button>

      </div>
    </div>
  </Teleport>
</template>
<script setup>
defineEmits(['close']);
</script>