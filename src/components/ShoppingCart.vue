<script>
export default {
  name: 'ShoppingCart',
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    items: {
      type: Array,
      required: true
    }
  },
  emits: ['update:modelValue', 'remove', 'checkout'],
  watch: {
    modelValue(open) {
      document.body.classList.toggle('overflow-hidden', open)
    }
  },
  beforeUnmount() {
    document.body.classList.remove('overflow-hidden')
  },
  data() {
    return {
      customerName: '',
      email: '',
      formSubmitted: false
    }
  },
  computed: {
    totalCount() {
      return this.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    totalPrice() {
      return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    },
    countLabel() {
      const value = this.totalCount
      const last = value % 10
      const lastTwo = value % 100

      if (last === 1 && lastTwo !== 11) {
        return `${value} товар`
      }

      if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) {
        return `${value} товара`
      }

      return `${value} товаров`
    },
    emailValid() {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())
    },
    nameState() {
      if (!this.formSubmitted) {
        return null
      }

      return Boolean(this.customerName.trim())
    },
    emailState() {
      if (!this.formSubmitted) {
        return null
      }

      return this.emailValid
    }
  },
  methods: {
    close() {
      this.$emit('update:modelValue', false)
    },
    removeItem(id) {
      this.$emit('remove', id)
    },
    submitOrder() {
      this.formSubmitted = true

      if (!this.customerName.trim() || !this.emailValid) {
        return
      }

      this.$emit('checkout', {
        name: this.customerName.trim(),
        email: this.email.trim()
      })

      this.customerName = ''
      this.email = ''
      this.formSubmitted = false
    }
  }
}
</script>

<template>
  <div v-if="modelValue" class="offcanvas-backdrop fade show" @click="close"></div>
  <aside
    class="offcanvas offcanvas-end cart-panel"
    :class="{ show: modelValue }"
    tabindex="-1"
    role="dialog"
    aria-modal="true"
    aria-label="Корзина"
    :aria-hidden="modelValue ? 'false' : 'true'"
  >
    <div class="offcanvas-header">
      <h2 class="offcanvas-title h5 mb-0">Корзина</h2>
      <b-close-button aria-label="Закрыть" @click="close" />
    </div>
    <div class="offcanvas-body">
      <p v-if="items.length === 0" class="text-secondary mb-0">Корзина пуста</p>

      <div v-else>
        <p class="text-secondary">{{ countLabel }}</p>

        <b-list-group class="mb-3">
          <b-list-group-item
            v-for="item in items"
            :key="item.id"
            class="d-flex align-items-center gap-3 px-0"
          >
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.title"
              width="64"
              height="48"
              class="rounded object-fit-cover flex-shrink-0"
            />
            <span v-else class="bg-body-secondary rounded p-3 text-secondary flex-shrink-0">
              <i class="bi bi-image" aria-hidden="true"></i>
            </span>

            <div class="flex-grow-1 min-w-0">
              <p class="fw-semibold mb-0 text-truncate">{{ item.title }}</p>
              <p class="text-secondary small mb-0">${{ item.price }} × {{ item.quantity }}</p>
            </div>

            <div class="text-end">
              <p class="fw-bold mb-0">${{ item.price * item.quantity }}</p>
              <b-button
                variant="link"
                size="sm"
                class="p-0 text-secondary"
                @click="removeItem(item.id)"
              >
                Удалить
              </b-button>
            </div>
          </b-list-group-item>
        </b-list-group>

        <p class="fs-5 fw-bold">Итого: ${{ totalPrice }}</p>

        <b-form @submit.prevent="submitOrder">
          <b-form-group
            label="Имя"
            label-for="customer-name"
            class="mb-3"
            :state="nameState"
            invalid-feedback="Введите имя"
          >
            <b-form-input
              id="customer-name"
              v-model="customerName"
              placeholder="Иван"
              :state="nameState"
            />
          </b-form-group>

          <b-form-group
            label="Почта"
            label-for="customer-email"
            class="mb-3"
            :state="emailState"
            invalid-feedback="Введите корректную почту"
          >
            <b-form-input
              id="customer-email"
              v-model="email"
              type="email"
              placeholder="name@mail.ru"
              :state="emailState"
            />
          </b-form-group>

          <b-button type="submit" variant="primary" class="w-100">Оформить заказ</b-button>
        </b-form>
      </div>
    </div>
  </aside>
</template>
