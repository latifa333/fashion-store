<template>
  <section class="relative h-screen flex items-center overflow-hidden bg-[#A5C9FF] border-b-4 border-black">
    <div class="absolute inset-0 z-0 opacity-40">
      <img 
        src="https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&q=80&w=2000" 
        alt="Sky Background" 
        class="w-full h-full object-cover"
      />
    </div>

    <div class="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 h-full">
      
      <div class="flex flex-col justify-center p-8 lg:p-16 bg-white/10 backdrop-blur-sm border-r-4 border-black">
        <div ref="textContainer">
          <p class="hero-sub text-[#DFFF00] bg-black inline-block px-3 py-1 text-xs font-black uppercase tracking-[0.2em] mb-6">
            Collection Summer 2026
          </p>
          <h1 class="hero-title text-7xl md:text-8xl lg:text-9xl font-black text-black uppercase leading-[0.85] tracking-tighter mb-8">
            <span class="block">CREATE</span>
            <span class="block">YOUR</span>
            <span class="block">STYLE</span>
          </h1>
          <div class="max-w-sm mb-10">
            <p class="hero-desc text-black font-bold text-lg leading-tight uppercase">
              The lightweight foam resin that isn't rubber, isn't plastic. It's the future of footwear.
            </p>
          </div>
          <button class="hero-btn group relative px-10 py-4 bg-[#DFFF00] border-4 border-black text-black font-black uppercase tracking-tighter overflow-hidden transition-transform hover:-translate-y-1 active:translate-y-0">
            <span class="relative z-10">Shop All New</span>
            <div class="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>
      </div>

      <div class="relative hidden lg:flex items-center justify-center overflow-hidden">
        <div ref="floatingBrand" class="absolute text-[12vw] font-black text-white/20 select-none uppercase pointer-events-none rotate-90 whitespace-nowrap">
          HETOPIA
        </div>
        
        <div ref="heroImage" class="relative z-10 w-4/5 transform -rotate-12 hover:rotate-0 transition-transform duration-700">
          <img 
            src="https://images.unsplash.com/photo-1603191659812-ee978eeeef76?auto=format&fit=crop&q=80&w=1000" 
            alt="Product" 
            class="w-full border-4 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]"
          />
        </div>
        
        <div ref="newDropBadge" class="absolute bottom-10 right-10 w-32 h-32 bg-[#DFFF00] rounded-full border-4 border-black flex items-center justify-center text-center p-2 rotate-12 z-20 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]">
          <span class="font-black text-xs uppercase tracking-tighter">New Drop <br/> Available Now</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';

const textContainer = ref(null);
const heroImage = ref(null);
const floatingBrand = ref(null);
const newDropBadge = ref(null);

onMounted(() => {
  // Initial States
  gsap.set(".hero-sub", { x: -50, opacity: 0 });
  gsap.set(".hero-title span", { y: 100, rotate: 5, opacity: 0 });
  gsap.set(".hero-desc", { y: 20, opacity: 0 });
  gsap.set(".hero-btn", { scale: 0.8, opacity: 0 });
  gsap.set(heroImage.value, { opacity: 0, x: 300, rotate: 25 });
  gsap.set(floatingBrand.value, { opacity: 0, scale: 0.5 });
  gsap.set(newDropBadge.value, { scale: 0, opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

  // Entrance Sequence
  tl.to(".hero-sub", {
    x: 0,
    opacity: 1,
    duration: 1
  })
  .to(".hero-title span", {
    y: 0,
    rotate: 0,
    opacity: 1,
    duration: 1.2,
    stagger: 0.1
  }, "-=0.8")
  .to(heroImage.value, {
    x: 0,
    rotate: -12,
    opacity: 1,
    duration: 1.5,
    ease: "elastic.out(1, 0.75)"
  }, "-=1")
  .to(".hero-desc", {
    y: 0,
    opacity: 1,
    duration: 0.8
  }, "-=1")
  .to(".hero-btn", {
    scale: 1,
    opacity: 1,
    duration: 0.8,
    ease: "back.out(2)"
  }, "-=0.6")
  .to(floatingBrand.value, {
    scale: 1,
    opacity: 1,
    duration: 2,
    ease: "power2.inOut"
  }, "0.2")
  .to(newDropBadge.value, {
    scale: 1,
    opacity: 1,
    duration: 1,
    ease: "back.out(1.7)"
  }, "-=0.5");

  // Infinite Floating Animations
  gsap.to(heroImage.value, {
    y: -20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(newDropBadge.value, {
    rotate: -12,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });

  gsap.to(floatingBrand.value, {
    y: 40,
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
});
</script>

<style scoped>
/* Only hidden initially to prevent FOUC before GSAP takes over */
.hero-sub, .hero-title span, .hero-desc, .hero-btn {
  opacity: 0;
}
</style>