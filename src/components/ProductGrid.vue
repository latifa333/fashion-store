<template>
  <div class="py-10">
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6 border-b-4 border-black pb-6">
      <div class="relative">
        <h2 class="header-text text-6xl font-black uppercase tracking-tighter leading-none">
          Selected <br/> <span class="text-[#DFFF00] drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">Items</span>
        </h2>
      </div>

      <div class="relative group w-full md:w-auto">
        <label class="block text-[10px] font-black uppercase mb-1 tracking-widest">Filter By:</label>
        <select 
          v-model="localSort" 
          class="w-full md:w-64 appearance-none px-4 py-3 bg-white border-4 border-black rounded-none text-xs font-black uppercase tracking-widest focus:outline-none focus:bg-[#DFFF00] cursor-pointer transition-colors"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest</option>
          <option value="rating">Top Rated</option>
        </select>
        <div class="absolute right-4 bottom-3.5 pointer-events-none">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>
    </div>
    
    <div ref="grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 border-l-4 border-t-4 border-black">
      <div 
        v-for="product in products" 
        :key="product.id"
        class="product-item border-r-4 border-b-4 border-black"
      >
        <ProductCard
          :product="product"
          :is-wishlisted="isWishlisted(product.id)"
          @add-to-cart="$emit('add-to-cart', product)"
          @wishlist="$emit('wishlist', product)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import ProductCard from './ProductCard.vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const props = defineProps({
  products: Array,
  isWishlisted: Function,
});

const emit = defineEmits(['add-to-cart', 'wishlist', 'sort']);

const localSort = ref('featured');
const grid = ref(null);

watch(localSort, (val) => {
  emit('sort', val);
});

onMounted(() => {
  gsap.from(".header-text", {
    scrollTrigger: {
      trigger: ".header-text",
      start: "top 90%",
    },
    duration: 0.8,
    y: 50,
    opacity: 0,
    ease: "power4.out"
  });

  gsap.from(".product-item", {
    scrollTrigger: {
      trigger: grid.value,
      start: "top 85%",
    },
    duration: 0.6,
    scale: 0.9,
    opacity: 0,
    stagger: 0.1,
    ease: "back.out(1.7)"
  });
});
</script>

<style scoped>
select {
  background-image: none;
}
</style>