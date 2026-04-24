<template>
  <section class="relative py-24 bg-white border-y-4 border-black overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
      <span class="text-[30vw] font-black uppercase">JOIN US</span>
    </div>

    <div ref="newsletterBox" class="relative z-10 max-w-4xl mx-auto text-center px-6">
      <div class="inline-block bg-[#DFFF00] border-4 border-black px-4 py-1 mb-6 rotate-[-2deg]">
        <span class="text-xs font-black uppercase tracking-[0.2em] text-black">Member Exclusive</span>
      </div>
      
      <h2 class="text-6xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-4 text-black">
        Stay tuned to <br/> our <span class="italic underline decoration-8 decoration-[#DFFF00]">new drops</span>
      </h2>
      
      <p class="text-black font-bold uppercase text-sm tracking-widest max-w-lg mx-auto mb-10">
        Consumers no longer follow a unified standard. Get 15% off your first drop.
      </p>
      
      <div class="flex flex-col md:flex-row mt-8 max-w-xl mx-auto border-4 border-black bg-white shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
        <input 
          v-model="email"
          type="email" 
          placeholder="ENTER YOUR EMAIL"
          class="flex-1 px-6 py-5 bg-white text-black font-black placeholder:text-black/30 focus:outline-none focus:bg-[#F5F5F5] uppercase text-xs tracking-widest"
        />
        <button 
          @click="subscribe"
          class="px-10 py-5 bg-black text-[#DFFF00] font-black uppercase text-xs tracking-[0.3em] hover:bg-[#DFFF00] hover:text-black transition-colors border-t-4 md:border-t-0 md:border-l-4 border-black"
        >
          Subscribe
        </button>
      </div>
      
      <div class="mt-6 h-6">
        <p v-if="subscribed" class="success-msg text-black font-black uppercase text-xs tracking-widest inline-block bg-[#DFFF00] px-3 py-1 border-2 border-black">
          // Welcome to the collective
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import gsap from 'gsap';

const email = ref('');
const subscribed = ref(false);
const newsletterBox = ref(null);

const subscribe = () => {
  if (email.value) {
    subscribed.value = true;
    email.value = '';
    
    gsap.fromTo(".success-msg", 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.5, ease: "back.out(2)" }
    );

    setTimeout(() => {
      subscribed.value = false;
    }, 4000);
  } else {
    gsap.to(newsletterBox.value, {
      x: 10,
      duration: 0.1,
      repeat: 3,
      yoyo: true,
      ease: "power2.inOut",
      onComplete: () => gsap.set(newsletterBox.value, { x: 0 })
    });
  }
};

onMounted(() => {
  gsap.from(newsletterBox.value, {
    scrollTrigger: {
      trigger: newsletterBox.value,
      start: "top bottom-=100"
    },
    scale: 0.9,
    opacity: 0,
    duration: 1,
    ease: "expo.out"
  });
});
</script>

<style scoped>
input {
  caret-color: #DFFF00;
}
</style>