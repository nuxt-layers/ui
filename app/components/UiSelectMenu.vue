<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{
  modelValue: string
  items: readonly string[]
  placeholder?: string
  disabled?: boolean
  required?: boolean
}>(), { placeholder: '', disabled: false, required: false })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const selection = computed({
  get: () => props.modelValue,
  set: value => { if (value === '' || props.items.includes(value)) emit('update:modelValue', value) }
})
</script>

<template>
  <select v-model="selection" :disabled="disabled" :required="required"
    class="min-w-0 max-w-full rounded-control border border-edge-input-default bg-fill-input-default text-pen-input-default px-step-sm py-step-xs text-body focus-visible:outline-focus focus-visible:outline-offset-focus focus-visible:outline-edge-input-focus disabled:border-edge-input-disabled disabled:bg-fill-input-disabled disabled:text-pen-input-disabled">
    <option v-if="placeholder" value="" :disabled="required">{{ placeholder }}</option>
    <option v-for="item in items" :key="item" :value="item">{{ item }}</option>
  </select>
</template>
