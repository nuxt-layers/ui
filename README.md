# UI

Shared Vue/Nuxt presentation components for Nuxt Layers: accessible, localisable controls, layouts and safe rich-text drawing, styled only with Theme Manager's semantic vocabulary.

Part of the public contract is implemented; [CONTRACT.md](CONTRACT.md#status) states which part.

> **AI-driven development.** This repository is part of Nuxt Layers, an experimental initiative in which AI does the principal architecture, development, testing, security assessment and documentation, under human direction. The project owner decides requirements, governance, acceptance and releases. Every contribution meets the same standards, whatever its origin; the method is the *Development protocol* entry in [Resources](RESOURCES.md).

## What it offers

- Buttons, inputs, choices, tables, badges, alerts, panels, navigation and adaptive layouts.
- A contract for forms, dialogues, menus, tabs, data selection, progress, safe rich text and help markers.
- Typed properties and events, descriptive component metadata and an `en-GB` message catalogue.

It holds no business data, makes no network calls, defines no theme and grants no access.

## Using it

A Nuxt host composes Theme Manager and UI and imports UI's source list into its theme stylesheet. See [Install](CONTRACT.md#install) for dependencies and configuration.

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('')
</script>

<template>
  <label>Source <UiSelectMenu v-model="selected" :items="['one', 'two']" placeholder="Choose a source" /></label>
  <UiButton :disabled="!selected" @click="selected = ''">Clear selection</UiButton>
</template>
```

The example uses implemented components only.

## Dependencies

Nuxt and Vue from the host, Theme Manager for the theme, Error Normalisation for UI's error projections and, only for rich text, the Rich Text library.

## Documents

- [Public contract](CONTRACT.md)
- [Capability declaration](capability.json), [infrastructure requirements](infrastructure-requirements.json) and [toolchain](toolchain.json)
- [Contributing](CONTRIBUTING.md), [agent instructions](AGENTS.md), [changelog](CHANGELOG.md) and [resources](RESOURCES.md)
