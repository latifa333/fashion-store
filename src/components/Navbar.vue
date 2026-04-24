<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 bg-white border-b-4 border-black font-sans"
  >
    <div class="bg-[#DFFF00] border-b-2 border-black overflow-hidden py-1">
      <div class="whitespace-nowrap flex gap-4">
        <span
          v-for="i in 10"
          :key="i"
          class="text-[10px] font-black uppercase tracking-tighter"
        >
          *** OPEN FOR NEW COLLECTION *** OPEN FOR NEW COLLECTION
        </span>
      </div>
    </div>

    <div class="max-w-[1440px] mx-auto px-4 lg:px-6 py-3">
      <div class="flex items-center justify-between">
        <div
          class="flex items-center gap-3 cursor-pointer group"
          @click="$emit('home')"
        >
          <div
            class="w-8 h-8 bg-black flex items-center justify-center rounded-sm rotate-[-10deg] group-hover:rotate-0 transition-transform"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z"
                fill="#DFFF00"
              />
            </svg>
          </div>
          <span
            class="text-3xl font-black tracking-tighter uppercase leading-none"
            >HOTEPIA</span
          >
        </div>

        <div class="hidden md:flex gap-6">
          <button
            v-for="cat in ['all', 'women', 'men', 'accessories']"
            :key="cat"
            @click="$emit('category', cat)"
            :class="[
              'text-[11px] uppercase font-bold tracking-widest transition-all px-2 py-1',
              selectedCategory === cat
                ? 'bg-black text-white'
                : 'text-black hover:bg-[#DFFF00]',
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <div class="flex items-center divide-x-2 divide-black">
          <button class="px-4 hover:bg-[#DFFF00] py-1 transition-colors">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          <button
            @click="$emit('toggle-wishlist')"
            class="relative px-4 hover:bg-[#DFFF00] py-1 transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
              />
            </svg>
            <span
              v-if="wishlistCount > 0"
              class="absolute top-0 right-2 w-4 h-4 bg-black text-[#DFFF00] text-[9px] font-black flex items-center justify-center"
            >
              {{ wishlistCount }}
            </span>
          </button>

          <button
            @click="$emit('toggle-cart')"
            class="relative px-4 bg-black text-white py-1 hover:bg-[#DFFF00] hover:text-black transition-all"
          >
            <div class="flex items-center gap-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span class="text-[11px] font-black uppercase"
                >Cart ({{ cartCount }})</span
              >
            </div>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'

defineProps({
  selectedCategory: String,
  cartCount: Number,
  wishlistCount: Number,
})

defineEmits(["home", "category", "toggle-cart", "toggle-wishlist"])

onMounted(() => {
  const logo = document.querySelector('.group')
  const logoIcon = document.querySelector('.group > div')
  const logoText = document.querySelector('.group span')
  const nav = document.querySelector('nav')
  const marquee = document.querySelector('.bg-\\[\\#DFFF00\\]')
  const buttons = document.querySelectorAll('.hidden.md\\:flex button')
  const actionBtns = document.querySelectorAll('.divide-x-2 button')

  gsap.fromTo(nav, 
    { y: -200 },
    { y: 0, duration: 0.6, ease: "bounce.out" }
  )

  gsap.fromTo(marquee,
    { x: -100, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
  )

  const marqueeContent = marquee?.querySelector('div')
  if (marqueeContent) {
    gsap.to(marqueeContent, {
      x: "-50%",
      duration: 30,
      repeat: -1,
      ease: "none",
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % 100)
      }
    })
  }

  gsap.fromTo(logo,
    { scale: 0, rotation: -360 },
    { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.7)", delay: 0.2 }
  )

  gsap.fromTo(buttons,
    { y: -50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "elastic.out(1, 0.5)", delay: 0.3 }
  )

  gsap.fromTo(actionBtns,
    { x: 50, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power4.out", delay: 0.4 }
  )

  buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, { y: -5, scale: 1.1, duration: 0.2, ease: "power2.out" })
    })
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { y: 0, scale: 1, duration: 0.2, ease: "power2.out" })
    })
  })

  if (logoIcon) {
    logoIcon.addEventListener('mouseenter', () => {
      gsap.to(logoIcon, { rotation: 0, scale: 1.2, duration: 0.3, ease: "back.out(1.2)" })
    })
    logoIcon.addEventListener('mouseleave', () => {
      gsap.to(logoIcon, { rotation: -10, scale: 1, duration: 0.3, ease: "power2.out" })
    })
  }

  if (logoText) {
    logoText.addEventListener('mouseenter', () => {
      gsap.to(logoText, { letterSpacing: "2px", duration: 0.2, ease: "power2.out" })
    })
    logoText.addEventListener('mouseleave', () => {
      gsap.to(logoText, { letterSpacing: "0px", duration: 0.2, ease: "power2.out" })
    })
  }

  actionBtns.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, { scale: 1.05, duration: 0.2, ease: "power2.out" })
    })
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { scale: 1, duration: 0.2, ease: "power2.out" })
    })
  })
})
</script>

<style scoped>
@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  display: inline-flex;
  animation: marquee 20s linear infinite;
}
</style>