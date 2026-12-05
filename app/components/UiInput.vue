<script setup lang="ts">
withDefaults(defineProps<{ modelValue: string; type?: 'text' | 'search' | 'email'; disabled?: boolean; required?: boolean }>(), { type: 'text', disabled: false, required: false })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
function input(event: Event) { emit('update:modelValue', (event.target as HTMLInputElement).value) }
</script>

<template>
  <input :value="modelValue" :type="type" :disabled="disabled" :required="required"
    class="mt-1 block min-h-8 w-full min-w-0 rounded-control border border-edge-input-default bg-fill-input-default px-step-sm py-step-xs text-body text-pen-input-default aria-[invalid=true]:border-edge-error-default focus-visible:outline-focus focus-visible:outline-offset-focus focus-visible:outline-edge-base-active disabled:border-edge-input-disabled disabled:bg-fill-input-disabled disabled:text-pen-input-disabled"
    @input="input">
</template>
