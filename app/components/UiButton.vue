<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'link' | 'danger' | 'quiet'
  disabled?: boolean
  busy?: boolean
  touchTarget?: boolean
}>(), { type: 'button', variant: 'primary', disabled: false, busy: false, touchTarget: false })
const variants = {
  primary: 'border-edge-primary-default bg-fill-primary-default text-pen-primary-default hover:border-edge-primary-hover hover:bg-fill-primary-hover hover:text-pen-primary-hover active:bg-fill-primary-pressed active:text-pen-primary-pressed focus-visible:outline-edge-primary-focus disabled:border-edge-primary-disabled disabled:bg-fill-primary-disabled disabled:text-pen-primary-disabled',
  secondary: 'border-edge-base-default bg-fill-base-default text-pen-base-default hover:border-edge-base-hover hover:bg-fill-base-hover hover:text-pen-base-hover active:bg-fill-base-pressed active:text-pen-base-pressed focus-visible:outline-edge-base-focus disabled:border-edge-base-disabled disabled:bg-fill-base-disabled disabled:text-pen-base-disabled',
  danger: 'border-edge-error-default bg-fill-error-default text-pen-error-default hover:border-edge-error-hover hover:bg-fill-error-hover hover:text-pen-error-hover active:border-edge-error-active active:bg-fill-error-active active:text-pen-error-active disabled:border-edge-error-disabled disabled:bg-fill-error-disabled disabled:text-pen-error-disabled focus-visible:outline-edge-base-active',
  quiet: 'bg-fill-base-default text-pen-base-default hover:bg-fill-base-hover hover:text-pen-base-hover active:bg-fill-base-pressed active:text-pen-base-pressed aria-pressed:bg-fill-base-selected aria-pressed:text-pen-base-selected focus-visible:outline-edge-base-focus disabled:bg-fill-base-disabled disabled:text-pen-base-disabled',
  link: 'border-transparent bg-transparent text-pen-link-default hover:text-pen-link-hover active:text-pen-link-pressed focus-visible:outline-edge-link-focus disabled:text-pen-link-disabled underline'
}
const style = computed(() => variants[props.variant] ?? variants.primary)
defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <button :type="type" :disabled="disabled || busy" :aria-busy="busy || undefined"
    class="inline-flex max-w-full items-center justify-center rounded-control px-step-sm py-step-xs text-body font-medium focus-visible:outline-focus focus-visible:outline-offset-focus disabled:cursor-not-allowed"
    :class="[style, variant === 'quiet' ? 'border-0' : 'border', touchTarget ? 'min-h-[44px] min-w-[44px]' : 'min-h-8']" @click="$emit('click', $event)">
    <slot />
  </button>
</template>
