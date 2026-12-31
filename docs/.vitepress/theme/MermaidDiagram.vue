<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { renderMermaid } from './mermaid-renderer.js'

const props = defineProps<{ code: string }>()
const { isDark } = useData()
const svg = ref('')
const failed = ref(false)
const figure = ref<HTMLElement>()
const expanded = ref(false)
const fullWidth = ref(0)
let observer: ResizeObserver | undefined
let renderVersion = 0

function measure(): void {
  const container = figure.value
  if (!container) return
  const width = Math.ceil(container.querySelector('svg')?.viewBox.baseVal.width ?? 0)
  fullWidth.value = width > container.clientWidth * 1.1 ? width : 0
  if (!fullWidth.value) expanded.value = false
}

async function render(): Promise<void> {
  const version = ++renderVersion
  failed.value = false

  try {
    const result = await renderMermaid(props.code, isDark.value)
    if (version === renderVersion) svg.value = result
  } catch {
    if (version === renderVersion) {
      svg.value = ''
      failed.value = true
    }
  }
}

async function preserveLinkedHeading(_svg: string, previous: string): Promise<void> {
  if (previous || !location.hash || !figure.value) return
  const heading = document.querySelector('.vp-doc :is(h2, h3):target')
  if (!heading) return
  const top = heading.getBoundingClientRect().top
  if (top < 0 || top >= window.innerHeight || figure.value.getBoundingClientRect().top >= top) return
  await nextTick()
  window.scrollBy(0, heading.getBoundingClientRect().top - top)
}

// Keep browser-only rendering out of the static build and hydrate the source first.
onMounted(() => {
  watch([() => props.code, isDark], render, { immediate: true })
  watch(svg, preserveLinkedHeading)
  watch(svg, measure, { flush: 'post' })
  observer = new ResizeObserver(measure)
  observer.observe(figure.value!)
})
onUnmounted(() => {
  renderVersion++
  observer?.disconnect()
})
</script>

<template>
  <figure ref="figure" class="mermaid-diagram" aria-label="Mermaid 图表">
    <template v-if="svg">
      <figcaption v-if="fullWidth" class="mermaid-controls">
        <span v-if="expanded">左右滚动查看</span>
        <button type="button" :aria-expanded="expanded" @click="expanded = !expanded">
          {{ expanded ? '适应页宽' : '放大查看' }}
        </button>
      </figcaption>
      <div class="mermaid-viewport" :tabindex="expanded ? 0 : undefined">
        <div class="mermaid-diagram-svg" :style="{ width: expanded ? `${fullWidth}px` : undefined }" v-html="svg" />
      </div>
    </template>
    <div v-else>
      <p v-if="failed" class="mermaid-diagram-error" role="alert">
        图表渲染失败，请检查 Mermaid 语法。
      </p>
      <pre><code>{{ code }}</code></pre>
    </div>
  </figure>
</template>
