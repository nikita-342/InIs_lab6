<script>
export default {
  name: 'ProductCard',
  props: {
    id: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    rating: {
      type: Number,
      required: true
    },
    reviews: {
      type: Number,
      required: true
    },
    image: {
      type: String,
      default: ''
    }
  },
  emits: ['add-to-cart'],
  data() {
    return {
      quantity: 1,
      minQuantity: 1,
      maxQuantity: 99
    }
  },
  computed: {
    formattedRating() {
      return Number(this.rating).toFixed(1)
    }
  },
  methods: {
    normalize(value) {
      const number = Number(value)

      if (!Number.isFinite(number)) {
        return this.minQuantity
      }

      return Math.min(this.maxQuantity, Math.max(this.minQuantity, Math.trunc(number)))
    },
    decrease() {
      this.quantity = this.normalize(Number(this.quantity) - 1)
    },
    increase() {
      this.quantity = this.normalize(Number(this.quantity) + 1)
    },
    fixQuantity() {
      this.quantity = this.normalize(this.quantity)
    },
    addToCart() {
      const quantity = this.normalize(this.quantity)
      this.quantity = quantity

      this.$emit('add-to-cart', {
        id: this.id,
        title: this.title,
        price: this.price,
        image: this.image,
        quantity
      })
    }
  }
}
</script>

<template>
  <b-card class="h-100 shadow-sm" body-class="d-flex flex-column">
    <template #img>
      <div class="ratio ratio-16x9 bg-body-secondary rounded-top overflow-hidden">
        <img
          v-if="image"
          :src="image"
          :alt="title"
          class="object-fit-cover rounded-top"
        />
        <div v-else class="d-flex align-items-center justify-content-center text-secondary">
          <i class="bi bi-image fs-1" aria-hidden="true"></i>
        </div>
      </div>
    </template>

    <b-card-title class="h5 mb-1">{{ title }}</b-card-title>
    <b-card-text class="text-secondary text-truncate mb-2">{{ description }}</b-card-text>

    <div class="d-flex align-items-center gap-2 mb-3">
      <span class="text-warning" aria-hidden="true">
        <i v-for="star in 5" :key="star" class="bi bi-star-fill"></i>
      </span>
      <span class="fw-semibold small">{{ formattedRating }}</span>
      <span class="text-secondary small">({{ reviews }})</span>
    </div>

    <div class="fs-4 fw-bold mb-3">${{ price }}</div>

    <div class="d-grid gap-2 mt-auto">
      <b-input-group aria-label="Количество товара">
        <template #prepend>
          <b-button
            variant="outline-secondary"
            aria-label="Уменьшить количество"
            :disabled="quantity <= minQuantity"
            @click="decrease"
          >
            −
          </b-button>
        </template>

        <b-form-input
          v-model="quantity"
          number
          type="number"
          class="qty-input text-center"
          :min="minQuantity"
          :max="maxQuantity"
          aria-label="Количество"
          @blur="fixQuantity"
        />

        <template #append>
          <b-button
            variant="outline-secondary"
            aria-label="Увеличить количество"
            :disabled="quantity >= maxQuantity"
            @click="increase"
          >
            +
          </b-button>
        </template>
      </b-input-group>

      <b-button variant="primary" @click="addToCart">Add to Cart</b-button>
    </div>
  </b-card>
</template>
