<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

type NavigationItem = {
  key: string
  to: RouteLocationRaw
  label: string
  accessibleLabel?: string
  current?: boolean
}
defineProps<{ label: string; items: readonly NavigationItem[] }>()
</script>

<template>
  <nav :aria-label="label" class="min-w-0">
    <ul class="flex min-w-0 flex-wrap items-stretch gap-step-xs border-b border-edge-base-default pb-step-xs">
      <li v-for="item in items" :key="item.key" class="min-w-0 max-w-full">
        <NuxtLink :to="item.to" :aria-label="item.accessibleLabel" :aria-current="item.current ? 'page' : undefined"
          class="flex min-h-[44px] min-w-[44px] max-w-full items-center justify-center gap-step-xs rounded-control border-b-2 px-step-sm py-step-xs text-body font-medium no-underline focus-visible:outline-focus focus-visible:outline-offset-focus focus-visible:outline-edge-base-focus"
          :class="item.current ? 'border-edge-base-selected bg-fill-base-selected text-pen-base-selected' : 'border-transparent bg-fill-base-default text-pen-base-default hover:bg-fill-base-hover hover:text-pen-base-hover active:bg-fill-base-pressed active:text-pen-base-pressed'">
          <span v-if="$slots.icon" aria-hidden="true" class="shrink-0"><slot name="icon" :item="item" /></span>
          <span class="min-w-0 wrap-anywhere">{{ item.label }}</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
