<template>
  <form class="checkout-card" @submit.prevent="emit('submit')">
    <div class="checkout-card-title checkout-form-top">
      <h2 class="heading-card">
        Delivery
      </h2>
      <button class="footer-link text-small" type="button" @click="fillSample">
        Fill in a sample address
      </button>
    </div>
    <div class="checkout-field-grid">
      <label v-for="field in fields" :key="field.name" class="checkout-field" :class="{ 'full-field': field.isFull }">
        <span class="text-label text-muted">{{ field.label }}</span>
        <input
          v-model="values[field.name]"
          :autocomplete="field.autocomplete"
          class="checkout-input"
          :name="field.name"
          required
          :type="field.type ?? 'text'"
        >
      </label>
    </div>
    <p class="text-small checkout-form-note text-muted">
      FOLD is a portfolio project. What you type here is not sent or saved, and there is no payment step.
    </p>
  </form>
</template>

<script setup lang="ts">
const emit = defineEmits<{ submit: [] }>()

const fields = [
  {
    name: 'name',
    label: 'Full name',
    autocomplete: 'name',
    sample: 'Paper Person'
  },
  {
    name: 'email',
    label: 'Email',
    autocomplete: 'email',
    type: 'email',
    sample: 'you@example.com'
  },
  {
    name: 'address',
    label: 'Address',
    autocomplete: 'street-address',
    sample: '5 Grid Street',
    isFull: true
  },
  {
    name: 'city',
    label: 'City',
    autocomplete: 'address-level2',
    sample: 'Lagos'
  },
  {
    name: 'country',
    label: 'Country',
    autocomplete: 'country-name',
    sample: 'Nigeria'
  }
]

const values = reactive<Record<string, string>>(Object.fromEntries(fields.map(({ name }) => [name, ''])))

const fillSample = () => {
  fields.forEach(({ name, sample }) => {
    values[name] = sample
  })
}
</script>
