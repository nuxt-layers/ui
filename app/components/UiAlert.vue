<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
const props = withDefaults(defineProps<{ tone?: 'error' | 'success' | 'info' | 'warning'; title?: string; focusOnMount?: boolean }>(), { tone: 'info', focusOnMount: false })
const element = ref<HTMLElement | null>(null)
const tones = {
  error: 'border-edge-error-default bg-fill-error-default text-pen-error-default',
  success: 'border-edge-success-default bg-fill-success-default text-pen-success-default',
  info: 'border-edge-info-default bg-fill-info-default text-pen-info-default',
  warning: 'border-edge-warning-default bg-fill-warning-default text-pen-warning-default',
}
const style = computed(() => tones[props.tone] ?? tones.info)
onMounted(() => { if (props.tone === 'error' && props.focusOnMount) element.value?.focus() })
</script>

<template>
  <div ref="element" :class="style" class="rounded-panel border p-step-md focus-visible:outline-focus focus-visible:outline-offset-focus focus-visible:outline-edge-base-active" :role="tone === 'error' ? 'alert' : 'status'" :tabindex="tone === 'error' ? -1 : undefined">
    <p v-if="title" class="font-semibold">{{ title }}</p>
    <slot />
  </div>
</template>
