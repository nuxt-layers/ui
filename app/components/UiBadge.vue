<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ tone?: 'neutral' | 'success' | 'warning' | 'error' }>(), { tone: 'neutral' })
const tones = {
  neutral: 'border-edge-base-default bg-fill-base-default text-pen-base-default',
  success: 'border-edge-success-default bg-fill-success-default text-pen-success-default',
  warning: 'border-edge-warning-default bg-fill-warning-default text-pen-warning-default',
  error: 'border-edge-error-default bg-fill-error-default text-pen-error-default'
}
const style = computed(() => tones[props.tone] ?? tones.neutral)
</script>

<template>
  <span class="inline-flex max-w-full items-center rounded-control border px-step-xs py-step-2xs text-caption font-medium" :class="style"><slot /></span>
</template>
