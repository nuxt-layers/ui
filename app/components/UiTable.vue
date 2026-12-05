<script setup lang="ts" generic="T extends object">
type Column = { accessorKey: string; header: string }
const props = defineProps<{
  data: readonly T[]
  columns: readonly Column[]
  label: string
  rowKey?: keyof T & string
}>()
defineSlots<{ cell?(props: { row: T; column: Column; value: unknown; text: string }): unknown }>()
function valueOf(row: T, key: string): unknown {
  return Object.hasOwn(row, key) ? (row as Record<string, unknown>)[key] : undefined
}
function keyOf(row: T, index: number): string | number {
  const key = props.rowKey ? valueOf(row, props.rowKey) : undefined
  return typeof key === 'string' || typeof key === 'number' ? key : index
}
function display(value: unknown): string {
  if (Array.isArray(value)) return value.map(item => display(item)).join(', ')
  return typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' ? String(value) : ''
}
</script>

<template>
  <div role="region" :aria-label="label" tabindex="0"
    class="min-w-0 max-w-full overflow-x-auto rounded-control border border-edge-base-default focus-visible:outline-focus focus-visible:outline-offset-focus focus-visible:outline-edge-base-focus">
    <table :aria-label="label" class="w-full border-collapse bg-fill-base-default text-pen-base-default text-body">
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.accessorKey" scope="col"
            class="border-b border-edge-base-default p-step-sm text-start font-semibold">{{ column.header }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in data" :key="keyOf(row, index)">
          <td v-for="column in columns" :key="column.accessorKey" class="border-b border-edge-base-default p-step-sm align-top">
            <slot name="cell" :row="row" :column="column" :value="valueOf(row, column.accessorKey)" :text="display(valueOf(row, column.accessorKey))">{{ display(valueOf(row, column.accessorKey)) }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
