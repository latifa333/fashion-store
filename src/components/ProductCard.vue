<template>
  <div 
    class="group cursor-pointer border-4 border-black bg-white transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
  >
    <div class="relative overflow-hidden aspect-[3/4] border-b-4 border-black bg-[#F5F5F5]">
      <img 
        :src="product.image" 
        :alt="product.name"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
      />
      
      <button 
        @click.stop="$emit('wishlist', product)"
        class="absolute top-0 right-0 w-12 h-12 bg-white border-l-4 border-b-4 border-black flex items-center justify-center hover:bg-[#DFFF00] transition-colors z-10"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" :stroke="isWishlisted ? 'black' : 'black'" stroke-width="2.5">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" :fill="isWishlisted ? 'black' : 'none'"/>
        </svg>
      </button>
      
      <div v-if="product.isSale" class="absolute top-4 left-0 px-3 py-1 bg-black text-[#DFFF00] text-[10px] font-black uppercase tracking-tighter">
        OUT OF STOCK
      </div>

      <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 backdrop-blur-[2px]">
        <button 
          @click="$emit('add-to-cart', product)" 
          class="bg-[#DFFF00] border-4 border-black px-6 py-3 font-black uppercase text-xs tracking-widest hover:bg-white transition-colors"
        >
          Add to Bag
        </button>
      </div>
    </div>
    
    <div class="p-4 bg-white">
      <div class="flex justify-between items-start gap-2">
        <h3 class="text-sm font-black uppercase tracking-tighter leading-none mb-2">{{ product.name }}</h3>
        <span class="bg-black text-white text-[10px] px-2 py-0.5 font-bold">NEW</span>
      </div>
      
      <div class="flex items-center gap-3">
        <span class="text-xl font-black italic tracking-tighter">${{ product.price }}</span>
        <span v-if="product.originalPrice" class="text-xs text-gray-400 line-through font-bold">${{ product.originalPrice }}</span>
      </div>

      <div class="flex items-center gap-2 mt-3 pt-3 border-t-2 border-black/5">
        <div class="flex gap-0.5">
          <div v-for="i in 5" :key="i" class="w-3 h-3 border border-black" :class="i <= 4 ? 'bg-black' : 'bg-transparent'"></div>
        </div>
        <span class="text-[9px] font-black uppercase opacity-50">{{ product.reviews }} ratings</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  product: Object,
  isWishlisted: Boolean,
});

defineEmits(['add-to-cart', 'wishlist']);
</script>

<style scoped>
.group:hover h3 {
  color: #DFFF00;
  -webkit-text-stroke: 1px black;
}
</style>