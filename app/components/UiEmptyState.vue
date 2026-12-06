<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>
<template>
  <div class="flex min-w-0 flex-col items-center gap-step-sm rounded-panel bg-fill-base-default px-step-md py-step-lg text-center text-pen-base-default">
    <div v-if="$slots.icon" aria-hidden="true" class="text-pen-muted-default"><slot name="icon" /></div>
    <p class="max-w-full wrap-anywhere text-body font-semibold">{{ title }}</p>
    <p v-if="description" class="max-w-[40rem] wrap-anywhere text-body text-pen-muted-default">{{ description }}</p>
    <div v-if="$slots.actions" class="flex flex-wrap justify-center gap-step-sm"><slot name="actions" /></div>
  </div>
</template>
