<template>
  <div class="@container/row min-w-0">
    <div class="grid min-w-0 items-start gap-step-sm" :class="$slots.actions ? '@min-[34rem]/row:grid-cols-[minmax(0,1fr)_auto] @min-[34rem]/row:items-center' : ''">
      <div class="min-w-0"><slot /></div>
      <div v-if="$slots.actions" class="flex min-w-0 flex-wrap items-center gap-step-sm @min-[34rem]/row:justify-end"><slot name="actions" /></div>
    </div>
    <div v-if="$slots.details" class="mt-step-sm min-w-0"><slot name="details" /></div>
  </div>
</template>
