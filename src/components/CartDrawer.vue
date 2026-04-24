<template>
  <Teleport to="body">
    <Transition @enter="onEnter" @leave="onLeave" :css="false">
      <div v-if="isOpen" class="fixed inset-0 z-[100] flex justify-end">
        <div ref="backdrop" class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="close"></div>
        
        <div ref="drawer" class="relative h-full w-full max-w-md bg-white border-l-8 border-black flex flex-col shadow-[-20px_0px_0px_0px_rgba(223,255,0,0.5)]">
          
          <div class="flex items-center justify-between p-6 border-b-4 border-black bg-[#DFFF00]">
            <h3 class="text-3xl font-black uppercase tracking-tighter italic">Your Bag</h3>
            <button @click="close" class="w-10 h-10 border-4 border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div class="flex-1 overflow-y-auto p-6 bg-[#F5F5F5] space-y-6">
            <div v-if="items.length === 0" class="text-center py-20">
              <div class="inline-block border-4 border-black p-6 bg-white rotate-3 mb-6">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <p class="font-black uppercase tracking-widest text-sm">Bag is Empty</p>
            </div>
            
            <div v-else class="space-y-4">
              <div v-for="item in items" :key="item.id" class="flex gap-4 p-4 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div class="w-24 h-24 border-2 border-black flex-shrink-0">
                  <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
                </div>
                <div class="flex-1 flex flex-col">
                  <div class="flex justify-between items-start">
                    <h4 class="font-black uppercase text-xs tracking-tighter leading-none">{{ item.name }}</h4>
                    <button @click="removeItem(item.id)" class="text-[10px] font-black underline uppercase hover:text-red-600">Remove</button>
                  </div>
                  <p class="text-xl font-black italic mt-1">${{ item.price }}</p>
                  
                  <div class="mt-auto flex items-center border-2 border-black w-fit">
                    <button @click="updateQuantity(item.id, item.quantity - 1)" class="px-2 py-1 hover:bg-[#DFFF00] border-r-2 border-black transition-colors">-</button>
                    <span class="text-xs font-black px-4">{{ item.quantity }}</span>
                    <button @click="updateQuantity(item.id, item.quantity + 1)" class="px-2 py-1 hover:bg-[#DFFF00] border-l-2 border-black transition-colors">+</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div v-if="items.length > 0" class="p-6 border-t-4 border-black bg-white">
            <div class="flex justify-between mb-2">
              <span class="text-xs font-black uppercase tracking-widest">Subtotal</span>
              <span class="text-2xl font-black italic">${{ total.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between mb-6 pb-4 border-b-2 border-black border-dashed">
              <span class="text-[10px] font-bold uppercase opacity-50">Estimated Shipping</span>
              <span class="text-[10px] font-bold uppercase">Free</span>
            </div>
            
            <button class="group relative w-full py-5 bg-black text-[#DFFF00] font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[4px_4px_0px_0px_rgba(223,255,0,1)]">
              <span class="relative z-10">Secure Checkout →</span>
              <div class="absolute inset-0 bg-[#DFFF00] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue';
import gsap from 'gsap';

const props = defineProps({
  isOpen: Boolean,
  items: Array,
  total: Number,
});

const emit = defineEmits(['close', 'update-quantity', 'remove']);

const drawer = ref(null);
const backdrop = ref(null);

const close = () => emit('close');
const updateQuantity = (id, qty) => {
  if (qty > 0) emit('update-quantity', { productId: id, quantity: qty });
};
const removeItem = (id) => emit('remove', id);

// GSAP Animations
const onEnter = (el, done) => {
  gsap.from(backdrop.value, {
    opacity: 0,
    duration: 0.3
  });
  gsap.from(drawer.value, {
    xPercent: 100,
    duration: 0.6,
    ease: "expo.out",
    onComplete: done
  });
};

const onLeave = (el, done) => {
  gsap.to(backdrop.value, {
    opacity: 0,
    duration: 0.3
  });
  gsap.to(drawer.value, {
    xPercent: 100,
    duration: 0.5,
    ease: "power2.in",
    onComplete: done
  });
};
</script>

<style scoped>
.overflow-y-auto::-webkit-scrollbar {
  width: 8px;
}
.overflow-y-auto::-webkit-scrollbar-track {
  background: white;
}
.overflow-y-auto::-webkit-scrollbar-thumb {
  background: black;
}
</style>