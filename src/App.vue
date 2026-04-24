<template>
  <div class="min-h-screen bg-[#F5F5F5] font-sans selection:bg-[#DFFF00] selection:text-black overflow-x-hidden">
    <Navbar 
      class="border-b-4 border-black sticky top-0 z-50 bg-white"
      :selected-category="selectedCategory"
      :cart-count="cartCount"
      :wishlist-count="wishlistCount"
      @home="resetCategory"
      @category="setCategory"
      @toggle-cart="toggleCart"
      @toggle-wishlist="toggleWishlist"
    />
    
    <div ref="mainContent" class="opacity-0">
      <HeroSection 
        v-if="selectedCategory === 'all'" 
        class="border-b-4 border-black"
      />
      
      <div class="flex flex-col lg:flex-row border-b-4 border-black">
        <aside class="lg:w-1/4 bg-[#DFFF00] p-8 border-b-4 lg:border-b-0 lg:border-r-4 border-black">
          <h2 class="text-4xl font-black uppercase leading-none mb-6 tracking-tighter">
            Stay tuned to our new drops
          </h2>
          <p class="text-sm font-medium mb-8 leading-tight">
            Consumers no longer follow a unified standard. We believe clothes reflect our personalities.
          </p>
          <button class="bg-white border-2 border-black px-6 py-2 font-bold hover:bg-black hover:text-white transition-colors uppercase text-xs tracking-widest">
            Get in touch
          </button>
        </aside>

        <main class="lg:w-3/4 bg-white p-6 md:p-12">
          <CategorySection v-if="selectedCategory === 'all'" @select="setCategory" />
          
          <ProductGrid 
            :products="filteredProducts"
            :is-wishlisted="isInWishlist"
            @add-to-cart="addToCart"
            @wishlist="toggleWishlist"
            @sort="setSort"
          />
        </main>
      </div>
      
      <Newsletter v-if="selectedCategory === 'all'" class="bg-black text-white" />
      <Footer class="bg-white border-t-4 border-black" />
    </div>
    
    <CartDrawer
      :is-open="isCartOpen"
      :items="cartItems"
      :total="cartTotal"
      @close="closeCart"
      @update-quantity="updateQuantity"
      @remove="removeFromCart"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useStore } from 'vuex';
import gsap from 'gsap';
import Navbar from './components/Navbar.vue';
import HeroSection from './components/HeroSection.vue';
import CategorySection from './components/CategorySection.vue';
import ProductGrid from './components/ProductGrid.vue';
import Newsletter from './components/Newsletter.vue';
import Footer from './components/Footer.vue';
import CartDrawer from './components/CartDrawer.vue';

const store = useStore();
const mainContent = ref(null);

const selectedCategory = computed(() => store.state.selectedCategory);
const filteredProducts = computed(() => store.getters.filteredProducts);
const cartCount = computed(() => store.getters.cartCount);
const cartTotal = computed(() => store.getters.cartTotal);
const cartItems = computed(() => store.getters.cartItems);
const wishlistCount = computed(() => store.getters.wishlistCount);
const isInWishlist = (id) => store.getters.isInWishlist(id);
const isCartOpen = computed(() => store.state.isCartOpen);

const setCategory = (category) => {
  store.commit('SET_CATEGORY', category);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const setSort = (sort) => {
  store.commit('SET_SORT', sort);
};

const resetCategory = () => {
  store.commit('SET_CATEGORY', 'all');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const addToCart = (product) => {
  store.dispatch('addToCart', product);
};

const removeFromCart = (id) => {
  store.commit('REMOVE_FROM_CART', id);
};

const updateQuantity = ({ productId, quantity }) => {
  store.commit('UPDATE_QUANTITY', { productId, quantity });
};

const toggleWishlist = (product) => {
  store.dispatch('toggleWishlist', product);
};

const toggleCart = () => {
  store.commit('TOGGLE_CART');
};

const closeCart = () => {
  store.commit('CLOSE_CART');
};

onMounted(() => {
  store.commit('LOAD_STORAGE');

  gsap.to(mainContent.value, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power4.out',
    delay: 0.2
  });
});
</script>
