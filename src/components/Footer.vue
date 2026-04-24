<template>
  <footer ref="footerRef" class="bg-black text-white pt-20 pb-10 border-t-8 border-black overflow-hidden">
    <div class="max-w-[1440px] mx-auto px-6">
      
      <div class="mb-16">
        <h2 class="footer-logo text-[15vw] font-black uppercase leading-[0.7] tracking-tighter text-white/10 select-none">
          HETOPIA
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 border-t-4 border-[#DFFF00] pt-12">
        <div class="footer-col opacity-0">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-10 h-10 bg-[#DFFF00] flex items-center justify-center rotate-12">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="3">
                <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
              </svg>
            </div>
            <span class="text-3xl font-black tracking-tighter uppercase text-white">HETOPIA</span>
          </div>
          <p class="text-gray-400 text-xs font-bold uppercase tracking-widest leading-relaxed">
            New standards for the new generation. Engineered for 2026.
          </p>
        </div>
        
        <div class="footer-col opacity-0">
          <h4 class="text-[#DFFF00] font-black uppercase tracking-widest text-xs mb-6 underline decoration-2 underline-offset-8">Catalog</h4>
          <ul class="space-y-3 text-sm font-bold uppercase tracking-tighter text-white">
            <li class="hover:text-[#DFFF00] transition-colors ">All Products</li>
            <li class="hover:text-[#DFFF00] transition-colors ">Women</li>
            <li class="hover:text-[#DFFF00] transition-colors ">Men</li>
            <li class="hover:text-[#DFFF00] transition-colors ">Accessories</li>
          </ul>
        </div>
        
        <div class="footer-col opacity-0">
          <h4 class="text-[#DFFF00] font-black uppercase tracking-widest text-xs mb-6 underline decoration-2 underline-offset-8">Support</h4>
          <ul class="space-y-3 text-sm font-bold uppercase tracking-tighter text-white">
            <li class="hover:text-[#DFFF00] transition-colors ">Shipping</li>
            <li class="hover:text-[#DFFF00] transition-colors ">Returns</li>
            <li class="hover:text-[#DFFF00] transition-colors ">Privacy</li>
            <li class="hover:text-[#DFFF00] transition-colors ">FAQ</li>
          </ul>
        </div>
        
        <div class="footer-col opacity-0">
          <h4 class="text-[#DFFF00] font-black uppercase tracking-widest text-xs mb-6 underline decoration-2 underline-offset-8">Social</h4>
          <div class="flex flex-wrap gap-3">
            <div v-for="social in ['IG', 'TW', 'TK', 'YT']" :key="social" 
              class="w-12 h-12 border-2 border-white flex items-center justify-center font-black text-xs text-white hover:bg-[#DFFF00] hover:text-black hover:border-black transition-all cursor-pointer">
              {{ social }}
            </div>
          </div>
        </div>
      </div>
      
      <div class="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="bg-[#DFFF00] text-black px-6 py-2 text-[10px] font-black uppercase tracking-widest rotate-[-1deg]">
          &copy; 2026 HETOPIA x RAYAN
        </div>
        <div class="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
          Built for the future
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const footerRef = ref(null);

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: footerRef.value,
      start: "top bottom-=50",
    }
  });

  tl.from(".footer-logo", {
    x: -200,
    opacity: 0,
    duration: 1.2,
    ease: "expo.out"
  })
  .to(".footer-col", {
    opacity: 1,
    y: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: "power4.out"
  }, "-=0.8");
});
</script>

<style scoped>
footer {
  background-color: #000000;
}
</style>