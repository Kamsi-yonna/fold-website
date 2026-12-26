<template>
  <section id="ethos" ref="root" class="section">
    <div class="container">
      <div class="home-ethos-block">
        <div class="home-ethos-intro">
          <h2 class="heading-section" data-reveal="lines">
            Good stationery should<br>get out of your way.
          </h2>
          <p class="text-lead text-muted" data-reveal="lines">
            FOLD started because too many notebooks look great online and fall apart after two weeks of real use. We make plain, tactile tools that hold up.
          </p>
        </div>
        <div id="specs" class="home-ethos-grid" data-reveal="unroll">
          <div v-for="card in cards" :key="card.title" class="ethos-card">
            <div class="ethos-card-frame">
              <component :is="card.drawing" />
            </div>
            <div class="ethos-card-text">
              <h3 class="heading-card" data-reveal="lines">
                {{ card.title }}
              </h3>
              <p class="text-body text-muted" data-reveal="lines">
                {{ card.text }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { BindingDrawing, CoverDrawing, PaperDrawing } from '#components'

const root = ref<HTMLElement | null>(null)

useReveal(root)

const cards = [
  {
    title: '100 GSM Acid-Free Stock',
    text: 'The weight in every notebook. Handles fountain pens without feathering, and the ink stays on its own page.',
    drawing: PaperDrawing
  },
  {
    title: 'Smyth-Sewn Lay-Flat Binding',
    text: 'Folded sections, sewn through the spine with thread. It opens flat on page one and stays there.',
    drawing: BindingDrawing
  },
  {
    title: 'Recycled Board Covers',
    text: 'Stiff enough to write on without a desk. Blank on the outside, because you know what a notebook is.',
    drawing: CoverDrawing
  }
]
</script>
