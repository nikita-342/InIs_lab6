<script>
import ProductCard from './ProductCard.vue'
import { asset } from '../assetUrl'

export default {
  name: 'ProductList',
  components: {
    ProductCard
  },
  emits: ['add-to-cart'],
  data() {
    return {
      products: [
        {
          id: 1,
          title: 'Modern UI kit',
          description: 'Modern interface components for web ...',
          price: 29,
          rating: 5.0,
          reviews: 127,
          image: asset('product-preview.svg')
        },
        {
          id: 2,
          title: 'Icon Pack Pro',
          description: '800+ outlined icons for apps and sites',
          price: 19,
          rating: 4.9,
          reviews: 84,
          image: asset('product-icons.svg')
        },
        {
          id: 3,
          title: 'Landing Kit',
          description: 'Ready-made sections for product pages',
          price: 39,
          rating: 4.8,
          reviews: 56,
          image: asset('product-landing.svg')
        },
        {
          id: 4,
          title: 'Mockup Bundle',
          description: 'Device and presentation mockups pack',
          price: 24,
          rating: 5.0,
          reviews: 203,
          image: asset('product-mockups.svg')
        }
      ]
    }
  },
  methods: {
    onAddToCart(product) {
      this.$emit('add-to-cart', product)
    }
  }
}
</script>

<template>
  <b-container>
    <header class="mb-4">
      <h1 class="fw-bold mb-2">Цифровые товары</h1>
      <p class="text-secondary fs-5 mb-0">UI-киты, иконки и мокапы для ваших проектов</p>
    </header>

    <p v-if="products.length === 0" class="text-secondary mb-0">Товары не найдены</p>

    <b-row v-else gutter-x="4" gutter-y="4">
      <b-col
        v-for="product in products"
        :key="product.id"
        cols="12"
        sm="6"
        md="6"
        lg="4"
        xl="3"
      >
        <ProductCard
          :id="product.id"
          :title="product.title"
          :description="product.description"
          :price="product.price"
          :rating="product.rating"
          :reviews="product.reviews"
          :image="product.image"
          @add-to-cart="onAddToCart"
        />
      </b-col>
    </b-row>
  </b-container>
</template>
