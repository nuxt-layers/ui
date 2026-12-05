<template>
  <div class="@container/workspace min-w-0 w-full">
    <div v-if="$slots.toolbar" class="mb-step-md min-w-0"><slot name="toolbar" /></div>
    <div class="grid min-w-0 gap-step-md" :class="$slots.navigation ? '@min-[48rem]/workspace:grid-cols-[minmax(11rem,15rem)_minmax(0,1fr)]' : ''">
      <div v-if="$slots.navigation" class="min-w-0"><slot name="navigation" /></div>
      <div class="min-w-0"><slot /></div>
    </div>
  </div>
</template>
