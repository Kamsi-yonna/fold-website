<template>
  <div ref="tabList" aria-label="Product details" class="product-tab-list" role="tablist">
    <button
      v-for="name in tabNames"
      :id="`tab-${name}`"
      :key="name"
      :aria-controls="`panel-${name}`"
      :aria-selected="name === activeTab"
      class="filter-tab"
      :class="{ 'active-tab': name === activeTab }"
      role="tab"
      :tabindex="name === activeTab ? 0 : -1"
      type="button"
      @click="activeTab = name"
      @keydown.left.prevent="move(-1)"
      @keydown.right.prevent="move(1)"
    >
      {{ name }}
    </button>
    <span aria-hidden="true" class="filter-tab-marker" />
  </div>
  <div class="product-panel-list">
    <div
      id="panel-Specs"
      aria-labelledby="tab-Specs"
      class="product-specs-table"
      :class="{ 'panel-hidden': activeTab !== 'Specs' }"
      role="tabpanel"
    >
      <div v-for="row in rows" :key="row.label" class="specs-row">
        <div class="specs-row-label">
          {{ row.label }}
        </div>
        <div class="specs-row-value">
          {{ row.value }}
        </div>
      </div>
    </div>
    <div
      id="panel-About"
      aria-labelledby="tab-About"
      class="product-about-panel"
      :class="{ 'panel-hidden': activeTab !== 'About' }"
      role="tabpanel"
    >
      <p class="text-body">
        {{ product.description }}
      </p>
    </div>
    <div
      id="panel-Shipping"
      aria-labelledby="tab-Shipping"
      class="product-about-panel"
      :class="{ 'panel-hidden': activeTab !== 'Shipping' }"
      role="tabpanel"
    >
      <p class="text-body">
        Free shipping on orders over ${{ freeShippingOver }}. In truth nothing ships, because FOLD is a portfolio project.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{ product: Product }>()

const tabNames = ['Specs', 'About', 'Shipping'] as const
const activeTab = ref<typeof tabNames[number]>('Specs')
const tabList = ref<HTMLElement | null>(null)

useTabMarker(tabList, activeTab)

const rows = computed(() => [
  { label: 'Code', value: props.product.code },
  { label: 'Category', value: props.product.category },
  { label: 'Size / spec', value: props.product.spec },
  { label: 'Binding / tip', value: props.product.binding }
])

// Left and right arrow keys move between tabs
const move = (step: number) => {
  const next = (tabNames.indexOf(activeTab.value) + step + tabNames.length) % tabNames.length
  activeTab.value = tabNames[next]!
  document.getElementById(`tab-${activeTab.value}`)?.focus()
}
</script>
