<script>
import ProductList from './components/ProductList.vue'
import ShoppingCart from './components/ShoppingCart.vue'
import { asset } from './assetUrl'

export default {
  name: 'App',
  components: {
    ProductList,
    ShoppingCart
  },
  data() {
    return {
      cartItems: [],
      cartOpen: false,
      cartMessage: ''
    }
  },
  computed: {
    logo() {
      return asset('solara.svg')
    },
    cartCount() {
      return this.cartItems.reduce((sum, item) => sum + item.quantity, 0)
    }
  },
  methods: {
    toggleCart() {
      this.cartOpen = !this.cartOpen
    },
    addToCart(product) {
      const existing = this.cartItems.find((item) => item.id === product.id)

      if (existing) {
        existing.quantity += product.quantity
      } else {
        this.cartItems.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: product.quantity
        })
      }

      const word = product.quantity === 1 ? 'товар' : product.quantity < 5 ? 'товара' : 'товаров'
      this.cartMessage = `${product.title}: +${product.quantity} ${word}`
      this.showMessage()
    },
    removeFromCart(id) {
      this.cartItems = this.cartItems.filter((item) => item.id !== id)
    },
    checkout(order) {
      this.cartItems = []
      this.cartOpen = false
      this.cartMessage = `Заказ оформлен: ${order.name}`
      this.showMessage()
    },
    showMessage() {
      clearTimeout(this.messageTimer)
      this.messageTimer = setTimeout(() => {
        this.cartMessage = ''
      }, 2000)
    }
  },
  beforeUnmount() {
    clearTimeout(this.messageTimer)
  }
}
</script>

<template>
  <div class="bg-body-tertiary min-vh-100 d-flex flex-column">
    <b-navbar sticky="top" variant="white" class="border-bottom shadow-sm py-2">
      <b-navbar-brand href="/" class="d-flex align-items-center py-0 me-0">
        <img v-if="logo" :src="logo" alt="solara" height="48" />
        <span v-else class="fw-bold fs-3">solara</span>
      </b-navbar-brand>

      <div class="d-flex align-items-center gap-2 ms-auto">
        <b-button variant="light" class="border-0" aria-label="Поиск">
          <i class="bi bi-search fs-5"></i>
        </b-button>
        <b-button variant="light" class="border-0" aria-label="Профиль">
          <i class="bi bi-person fs-5"></i>
        </b-button>
        <b-button
          :variant="cartOpen ? 'secondary' : 'light'"
          class="position-relative border-0"
          aria-label="Корзина"
          @click="toggleCart"
        >
          <i class="bi bi-cart fs-5"></i>
          <b-badge
            v-if="cartCount > 0"
            variant="primary"
            pill
            class="position-absolute top-0 start-100 translate-middle"
          >
            {{ cartCount }}
          </b-badge>
        </b-button>
      </div>
    </b-navbar>

    <main class="flex-grow-1 py-4 py-lg-5">
      <ProductList @add-to-cart="addToCart" />
    </main>

    <ShoppingCart
      v-model="cartOpen"
      :items="cartItems"
      @remove="removeFromCart"
      @checkout="checkout"
    />

    <div
      v-if="cartMessage"
      class="store-toast position-fixed bottom-0 start-50 translate-middle-x mb-4"
    >
      <b-alert :model-value="true" variant="primary" class="mb-0 shadow">
        {{ cartMessage }}
      </b-alert>
    </div>
  </div>
</template>
