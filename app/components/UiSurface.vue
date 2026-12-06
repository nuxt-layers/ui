<script setup lang="ts">
withDefaults(defineProps<{ as?: 'article' | 'aside' | 'div' | 'section'; labelledBy?: string; bordered?: boolean }>(), { as: 'section', bordered: true })
</script>
<template>
  <component :is="as" :aria-labelledby="labelledBy" class="rounded-panel bg-fill-base-default p-step-md text-pen-base-default" :class="bordered ? 'border border-edge-base-default' : ''"><slot /></component>
</template>
