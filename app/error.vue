<template>
  <NuxtLayout>
    <section class="section">
      <div class="container">
        <div class="error-grid">
          <div class="error-text">
            <h1 class="heading-display">
              {{ isMissing ? 'Blank page.' : 'Something tore.' }}
            </h1>
            <p class="text-lead text-muted">
              {{ isMissing ? 'There is nothing at this address.' : 'This page did not load. Try again in a moment.' }}
            </p>
            <button class="btn-primary" type="button" @click="clearError({ redirect: '/' })">
              Back to the shelf
            </button>
          </div>
          <BlankSheet :code="error.statusCode ?? 500" />
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isMissing = computed(() => props.error.statusCode === 404)

usePageMeta({
  title: isMissing.value ? 'Page not found' : 'Error'
})
</script>
