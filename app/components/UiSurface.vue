<script setup lang="ts">
withDefaults(defineProps<{ as?: 'article' | 'aside' | 'div' | 'section'; labelledBy?: string }>(), { as: 'section' })
</script>
<template>
  <component :is="as" :aria-labelledby="labelledBy" class="rounded-panel border border-edge-base-default bg-fill-base-default p-step-md text-pen-base-default"><slot /></component>
</template>
