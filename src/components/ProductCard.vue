<template>
  <div class="group relative bg-white rounded-lg border border-neutral-100 overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(255,69,0,0.2)]">
    
    <div class="relative h-64 overflow-hidden bg-neutral-50">
      <img 
        :src="product.image" 
        :alt="product.name"
        class="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
      />
      
      <div class="absolute top-4 left-0">
        <span class="bg-[#1A1A1A] text-[10px] font-black text-white py-1 px-3 uppercase tracking-[0.2em] backdrop-blur-sm font-['Bebas_Neue']">
          {{ product.category }}
        </span>
      </div>

      <div v-if="!product.inStock" class="absolute inset-0 bg-white/80 backdrop-blur-[2px] flex items-center justify-center">
        <span class="border border-[#FF4500]/40 px-4 py-1 text-[#FF4500] text-xs uppercase tracking-widest font-black font-['Bebas_Neue']">
          Currently Unavailable
        </span>
      </div>
    </div>
    
    <div class="p-6">
      <div class="flex items-center gap-2 mb-3">
        <div class="flex gap-0.5">
          <svg v-for="i in 5" :key="i" class="w-3 h-3" :class="i <= Math.round(product.rating) ? 'fill-[#FF4500]' : 'fill-neutral-200'" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <span class="text-[10px] text-[#FF4500]/70 font-['Bebas_Neue'] tracking-wide">/ {{ product.rating }}</span>
      </div>
      
      <h3 class="text-xl font-black text-neutral-900 mb-2 tracking-tight group-hover:text-[#FF4500] transition-colors font-['Anton'] uppercase">
        {{ product.name }}
      </h3>
      
      <p class="text-neutral-600 text-sm leading-relaxed mb-6 font-medium font-['Manrope']">
        {{ product.description }}
      </p>
      
      <div class="flex items-end justify-between">
        <div class="flex flex-col">
          <span class="text-2xl font-black text-neutral-900 font-['Bebas_Neue'] tracking-wide">
            <span class="text-sm text-[#FF4500] font-bold mr-1 font-['Manrope']">$</span>{{ product.price }}
          </span>
        </div>
        
        <button
          @click="$emit('add-to-cart', product)"
          :disabled="!product.inStock"
          class="group/btn relative h-10 px-6 overflow-hidden border border-[#1A1A1A]/20 transition-all hover:border-[#FF4500] disabled:opacity-10 disabled:cursor-not-allowed"
        >
          <div class="absolute inset-0 bg-[#FF4500] translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300"></div>
          <span class="relative z-10 text-[#1A1A1A] group-hover/btn:text-white text-xs font-black uppercase tracking-[0.15em] transition-colors duration-300 font-['Bebas_Neue']">
            Add to Cart
          </span>
        </button>
      </div>
    </div>

    <div class="absolute top-0 right-0 w-12 h-12 bg-[#FF4500]/5 rotate-45 translate-x-6 -translate-y-6"></div>
  </div>
</template>
<script setup>
defineProps(['product']);
defineEmits(['add-to-cart']);
</script>