import { createStore } from 'vuex';
import { products } from '../data/products';

export default createStore({
  state: {
    products: products,
    cart: [],
    wishlist: [],
    selectedCategory: 'all',
    selectedSort: 'featured',
    isCartOpen: false,
  },

  getters: {
    filteredProducts: (state) => {
      let filtered = [...state.products];
      
      if (state.selectedCategory !== 'all') {
        filtered = filtered.filter(p => p.category === state.selectedCategory);
      }
      
      if (state.selectedSort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (state.selectedSort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (state.selectedSort === 'newest') {
        filtered.sort((a, b) => (b.isNew ? 1 : -1));
      } else if (state.selectedSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      }
      
      return filtered;
    },
    
    cartCount: (state) => {
      return state.cart.reduce((sum, item) => sum + item.quantity, 0);
    },
    
    cartTotal: (state) => {
      return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },
    
    cartItems: (state) => state.cart,
    wishlistCount: (state) => state.wishlist.length,
    isInWishlist: (state) => (id) => state.wishlist.some(item => item.id === id),
  },

  mutations: {
    SET_CATEGORY(state, category) {
      state.selectedCategory = category;
    },
    
    SET_SORT(state, sort) {
      state.selectedSort = sort;
    },
    
    ADD_TO_CART(state, product) {
      const existing = state.cart.find(item => item.id === product.id);
      if (existing) {
        existing.quantity++;
      } else {
        state.cart.push({ ...product, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    
    REMOVE_FROM_CART(state, productId) {
      state.cart = state.cart.filter(item => item.id !== productId);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    
    UPDATE_QUANTITY(state, { productId, quantity }) {
      const item = state.cart.find(item => item.id === productId);
      if (item && quantity > 0) {
        item.quantity = quantity;
      } else if (quantity === 0) {
        state.cart = state.cart.filter(item => item.id !== productId);
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    
    TOGGLE_WISHLIST(state, product) {
      const exists = state.wishlist.find(item => item.id === product.id);
      if (exists) {
        state.wishlist = state.wishlist.filter(item => item.id !== product.id);
      } else {
        state.wishlist.push(product);
      }
      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    },
    
    TOGGLE_CART(state) {
      state.isCartOpen = !state.isCartOpen;
    },
    
    CLOSE_CART(state) {
      state.isCartOpen = false;
    },
    
    LOAD_STORAGE(state) {
      const savedCart = localStorage.getItem('cart');
      const savedWishlist = localStorage.getItem('wishlist');
      if (savedCart) state.cart = JSON.parse(savedCart);
      if (savedWishlist) state.wishlist = JSON.parse(savedWishlist);
    },
  },

  actions: {
    addToCart({ commit }, product) {
      commit('ADD_TO_CART', product);
    },
    
    toggleWishlist({ commit }, product) {
      commit('TOGGLE_WISHLIST', product);
    },
  },
});