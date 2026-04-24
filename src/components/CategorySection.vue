<template>
  <section class="py-16 border-t-4 border-black bg-white">
    <div class="flex items-end justify-between mb-12 px-4 md:px-8">
      <div class="max-w-md">
        <p
          class="category-reveal text-[#DFFF00] bg-black inline-block px-2 py-0.5 text-[10px] font-black uppercase tracking-widest mb-2"
        >
          Browse Universe
        </p>
        <h2
          class="category-reveal text-6xl font-black uppercase tracking-tighter leading-[0.9]"
        >
          Explore <br />
          <span class="italic">Collections</span>
        </h2>
      </div>
      <div class="hidden md:block text-right category-reveal">
        <span class="text-[10px] font-bold uppercase tracking-widest opacity-30"
          >Scroll to Explore — 2026</span
        >
      </div>
    </div>

    <div
      class="grid grid-cols-1 md:grid-cols-3 border-y-4 border-black bg-black"
    >
      <div
        v-for="(cat, index) in categories"
        :key="cat.name"
        @click="$emit('select', cat.key)"
        :class="[
          'cat-card relative h-[600px] overflow-hidden group bg-white cursor-pointer',
          index !== categories.length - 1 ? 'md:border-r-4 border-black' : '',
        ]"
      >
        <div class="absolute inset-0 h-[120%] -top-[10%]">
          <img
            :src="cat.image"
            :alt="cat.name"
            class="cat-image w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-out scale-110 group-hover:scale-100"
          />
        </div>

        <div
          class="absolute inset-0 bg-black/20 group-hover:bg-[#DFFF00]/10 transition-colors duration-500"
        ></div>

        <div class="absolute inset-0 flex flex-col justify-end p-8">
          <div class="relative z-10">
            <span
              class="text-white bg-black px-2 py-1 text-[10px] font-black uppercase mb-2 inline-block"
            >
              0{{ index + 1 }}
            </span>
            <h3
              class="text-5xl font-black text-white uppercase tracking-tighter leading-none group-hover:text-black transition-colors duration-300"
            >
              {{ cat.name }}
            </h3>

            <div
              class="h-0 group-hover:h-12 overflow-hidden transition-all duration-500 ease-expo"
            >
              <p
                class="text-black font-black uppercase text-xs mt-4 py-2 border-y-2 border-black inline-block bg-[#DFFF00] px-4"
              >
                Enter Store →
              </p>
            </div>
          </div>
        </div>

        <div
          class="absolute top-0 left-0 w-8 h-8 border-r-2 border-b-2 border-black opacity-0 group-hover:opacity-100 transition-opacity"
        ></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    name: "Women",
    key: "women",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Men",
    key: "men",
    image:
      "https://images.unsplash.com/photo-1512353087810-25dfcd100962?auto=format&fit=crop&q=80&w=1000",
  },
  {
    name: "Accessories",
    key: "accessories",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000",
  },
];

defineEmits(["select"]);

let ctx;

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from(".category-reveal", {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".category-reveal",
        start: "top 90%",
      },
    });

    gsap.from(".cat-card", {
      x: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "expo.out",
      scrollTrigger: {
        trigger: ".grid",
        start: "top 85%",
      },
    });

    gsap.utils.toArray(".cat-image").forEach((image) => {
      gsap.to(image, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: image.closest(".cat-card"),
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  });
});

onUnmounted(() => {
  if (ctx) ctx.revert();
});
</script>

<style scoped>
.ease-expo {
  transition-timing-function: cubic-bezier(0.87, 0, 0.13, 1);
}

.cat-card {
  backface-visibility: hidden;
}

.cat-image {
  will-change: transform;
}
</style>
