<template>
  <div class="footer-newsletter-block">
    <div class="footer-newsletter-text">
      <h3 class="heading-card">
        Batch notes
      </h3>
      <p class="text-body text-muted">
        One email when a new batch opens.
      </p>
    </div>
    <form class="newsletter-form" @submit.prevent="handleSubmit">
      <input
        v-model="email"
        aria-label="Email address"
        autocomplete="email"
        class="newsletter-input"
        placeholder="you@example.com"
        required
        type="email"
      >
      <button class="btn-secondary" type="submit">
        Sign up
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
const { show } = useToast()
const email = ref('')

// A placeholder. The address is not sent or saved anywhere
const handleSubmit = () => {
  email.value = ''
  show('Nothing was sent', 'There is no mailing list. FOLD is a portfolio project.')
}
</script>
