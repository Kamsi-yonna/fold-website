<template>
  <div aria-live="polite" role="status">
    <Transition name="toast">
      <div v-if="toast" class="toast-message">
        <div class="toast-marker" />
        <div class="toast-text">
          <div class="toast-title">
            {{ toast.title }}
          </div>
          <div class="text-small text-muted">
            {{ toast.text }}
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const { toast } = useToast()
</script>
