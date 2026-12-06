<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ tone?: 'neutral' | 'success' | 'info' | 'warning' | 'error' | 'notification' }>(), { tone: 'neutral' })
const tones = {
  neutral: 'bg-fill-base-default text-pen-base-default',
  success: 'bg-fill-success-default text-pen-success-default',
  info: 'bg-fill-info-default text-pen-info-default',
  warning: 'bg-fill-warning-default text-pen-warning-default',
  error: 'bg-fill-error-default text-pen-error-default',
  notification: 'bg-fill-notification-default text-pen-notification-default'
}
const style = computed(() => tones[props.tone] ?? tones.neutral)
</script>

<template>
  <span class="inline-flex min-w-0 max-w-full items-center rounded-full px-step-sm py-step-2xs text-caption font-medium wrap-anywhere" :class="style"><slot /></span>
</template>
