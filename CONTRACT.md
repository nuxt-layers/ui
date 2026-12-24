# UI public consumer contract

| Status | Value |
|---|---|
| Current | Development increment 1; use pinned reviewed revision for isolated development |
| Proposed target | Component and interaction primitive compatibility 1.0.0-target, bounded to the documented components below |
| Acceptance | Not established by this documentation; wider UI capabilities and integrated acceptance remain subject to the approved design |

Development increment 1: generic accessible Vue components; no business state, network calls, permissions, durable state, theme definitions or runtime component registry. Theme Manager is the only authority for effective semantic tokens; UI remains functional without styling. No external component framework.

## Install
Use `@nuxt-layers/ui` at the accepted development revision, with Nuxt 4.7.1 and Vue 3.5.46. The host extends the layer (`extends: ['@nuxt-layers/ui']`) once to register the public components. Consumers use their documented names in templates or import them from Nuxt's generated `#components` module. This is the supported typed Nuxt composition boundary, including installed artefact layers. The SFC subpath exports identify component source for discovery; direct TypeScript imports from those subpaths are not currently a verified consumer interface. Include `@import '@nuxt-layers/ui/tailwind.css';` or `@source '<host-relative-path-to-node_modules>/@nuxt-layers/ui/app/components';` in the host's existing Theme Manager Tailwind pipeline. The source stylesheet declares source discovery only; never import a second theme or CSS reset.

Booking consumes only the documented generic component props, events and slots through Nuxt `#components`, together with the published stylesheet discovery path. The host composes Theme Manager's effective semantic theme once; a bundled default is a Theme Manager-provided theme, not an unstyled application. No UI component grants business authority, chooses tenant, caches protected data or substitutes Booking's actions. Loading/unknown/denied states and accessible labels are supplied by the source owner. The proposed compatibility facet is limited to these documented names and their semantics; do not infer supported versions for unpublished rich-text or other UI interfaces, or alter current package declaration before accepted version evidence.

## Settings
None. Labels, visible copy, and semantic variants are supplied by the caller. Theme Manager and localisation remain host-composed.

## Host passes
No service, persistence, authentication or initialisation port. Consumers supply props, slots and handlers; business decisions remain with the source owner.

## Client and server functions
| Component / source export | Props | Slots / events |
| --- | --- | --- |
| UiButton / `@nuxt-layers/ui/button` | type: button (default), submit, reset; variant: primary (default), secondary, link, danger, quiet; disabled, busy, touchTarget: boolean (default false; minimum 44 CSS px on both axes when true) | default slot; click: MouseEvent; busy disables native control |
| UiSelectMenu / `@nuxt-layers/ui/select-menu` | modelValue: string; items: readonly string[]; placeholder: string; itemLabels?: Readonly<Record<string,string>>; emptyOption?: boolean (default false); disabled, required: boolean | update:modelValue: string (v-model); native select semantics and keyboard type-ahead; unique nonempty options; empty string reserved for placeholder; itemLabels changes display only; emptyOption permits a blank option even when required (native validation remains) |
| UiTable / `@nuxt-layers/ui/table` | data: readonly T[]; columns: readonly {accessorKey:string,header:string}[]; label: nonempty localised string; rowKey?: keyof T & string | optional cell slot {row:T,column,value:unknown,text:string}; default renders primitive values and arrays as text; use unique column keys and stable unique rowKey for changing lists |
| UiBadge / `@nuxt-layers/ui/badge` | tone: neutral (default), success, info, warning, error, notification | default slot; passive borderless pill, no colour-only meaning |
| UiAlert / `@nuxt-layers/ui/alert` | tone: error, success, info (default), warning; title?: string; focusOnMount: boolean (default false) | default slot; alert/status semantics; explicit error focus on mount |
| UiInput / `@nuxt-layers/ui/input` | modelValue: string; type: text (default), search, email; disabled, required: boolean | update:modelValue: string; native input attributes including id, maxlength and aria-describedby pass through |
| UiSurface / `@nuxt-layers/ui/surface` | as: article, aside, div, section (default); labelledBy?: string; bordered?: boolean (default true) | default slot |
| UiWorkspace / `@nuxt-layers/ui/workspace` | none | toolbar, navigation, default; layout reflows below 48rem of available container width; caller owns landmarks and navigation controls |
| UiAdaptiveRow / `@nuxt-layers/ui/adaptive-row` | none | default, actions, details; actions move below content under 34rem of available row width; details remain full-width |
| UiNavigation / `@nuxt-layers/ui/navigation` | label: localised landmark name; items: readonly {key:string,to:RouteLocationRaw,label:string,accessibleLabel?:string,current?:boolean}[] | icon slot {item}; genuine Nuxt links, caller supplies authorised destinations and current item, 44px minimum touch targets and wrapping |
| UiEmptyState / `@nuxt-layers/ui/empty-state` | title: string; description?: string | optional icon and actions slots; use only for confirmed empty results, not loading, errors or denied access |

For local selection controls (not route navigation), use a quiet button with caller-owned `aria-pressed`; this has a borderless base surface and a semantic selected state. Navigation is a presentation primitive, not a route registry or authorisation mechanism. Provide unique stable keys, at most one current item, and accessible labels that include the visible wording. Icons are decorative. The selected semantic surface and an underline-shaped bottom indicator distinguish the current page; `aria-current="page"` conveys that state to assistive technology. Empty states render caller-supplied localised text, not inferred outcomes.

### Semantic status presentation

A badge is passive information, not an action, link, alert or live region. Use compact borderless pill geometry, paired semantic Fill and Pen tokens, and explicit localised text; never add hover, pressed, focus or click behaviour to a badge. Use neutral for ordinary classification, success for favourable/low-risk classification where the presenting owner explicitly qualifies it, info for informational/medium-risk classification, warning for elevated risk or caution, error for critical risk or failure, and notification for awaiting attention or a decision. The source/presenting owner supplies the meaning; a success-tone low-risk label is not a grant, committed outcome or security assurance. Existing tones remain compatible. Consumers must verify text contrast, wrapping and meaning in both colour modes and use alerts for actual outcome announcements. Theme Manager remains the sole palette authority.

The adaptive primitives use intrinsic grids and named CSS containers; thresholds are structural layout constraints, not competing design tokens. Consumers may use the workspace container name `workspace` for local responsive affordances and supply localised labels, selection and focus behaviour. Actions remain in one DOM order. The touch target option is an accessibility minimum, not a new theme scale. Neither primitive owns a route, category, authorisation or business state.

Example (Vue SFC):
```vue
<script setup lang="ts">
import { UiButton, UiSelectMenu } from '#components'
import { ref } from 'vue'
const selected = ref('')
</script>
<template>
  <label>Source <UiSelectMenu v-model="selected" :items="['one','two']" placeholder="Choose source" /></label>
  <UiButton :disabled="!selected" @click="selected = ''">Clear selection</UiButton>
</template>
```

`@nuxt-layers/ui/metadata` exports versioned descriptive JSON for component discovery and future authoring integration. It is not a Page Builder registry, validation engine or permission to execute arbitrary user-authored handlers. Page Builder owns declarative schemas, safe binding, registration, validation and orchestration; consume only approved props and actions.

## Permissions
Not applicable. Components render already-authorised caller data and emit local intents; server authorisation and mutations remain outside UI. No raw HTML rendering or user code evaluation.

## Screens
None. First behavioural acceptance is in Logging's consuming presentation, including light/dark themes, keyboard interaction, accessible names, table reflow, scoped controls and automated accessibility checks. Further variants and searchable selection, sorting, paging or rich text are added on actual consumer demand, not presumed implemented. No independent UI dashboard/test application is required for this increment.

## Headless surface
Not applicable. No server or headless service.

## You will hit this
The native select intentionally does not emulate a custom popup/listbox or searchable combobox. The table does not sort, fetch, page or mutate data; the consumer controls those operations. Use localised labels and visible status text. Do not override semantic tokens with raw colours. The legacy `@nuxt4-layers/ui/theme` and `tokens.css` exports are retired because they conflict with Theme Manager ownership; no accepted consumers were found in the repository search. Behavioural and accessibility acceptance remains pending until consumer verification passes.


## Content Editor presentation facet — UI compatibility 1 (target, additive)

The following public components are the scope required by Content Editor's target contract and the approved [UI presentation record](https://github.com/nuxt-layers/architecture/blob/master/docs/presentation/ui/presentation-record.md). They extend the existing named primitives without changing their props, events, slots, package entry points or defaults. No Content Editor dependency, no persistence or IAM calls. No claim of current availability, release or verification.

Register through the public Nuxt layer and `#components`; use the existing `tailwind.css` discovery and Theme Manager's public `presentation.css` effective semantic vocabulary. No private CSS variables, private theme API, direct theme assignment or additional theme layer. Geometry and keyboard behaviour are the UI owner's responsibility; no extra Theme Manager contract is needed by Content Editor.

```ts
export type UiDestination = { kind: 'route'; to: import('vue-router').RouteLocationRaw }
  | { kind: 'url'; href: string }
```

| Component | Props | Events | Slots / behaviour |
|---|---|---|---|
| UiToolbar | label: string (required) | none | default; labelled role=toolbar, one tab stop, arrow navigation between enabled items, Home/End, wraps at narrow widths, no keyboard trap |
The Editor uses documented existing accessible primitives and native labelled inputs/status controls where appropriate. No new business or presentation authority.

### Rich text

```ts
export interface UiRichTextReferences {
  documents?: Readonly<Record<string, { destination: UiDestination }>>   // by documentId
  assets?: Readonly<Record<string, { src?: string; href?: string }>>     // by assetId
}
```

| Component | Properties (default) | Behaviour |
|---|---|---|
| `UiRichText` | `nodes: readonly RichTextNode[]`, `profile: RichTextProfile` (required); `references?: UiRichTextReferences`; `headingBase` (`2`, 1 to 6) | Draws the safe tree on server and browser |

`RichTextNode` and `RichTextProfile` are Rich Text's types.

1. **Check before drawing.** UI rejects a tree that is not plain data, has accessors or cycles, exceeds 10 000 nodes or 1 000 000 characters of text in total, or fails `validateRichTextTree(1, nodes, profile)` (depth at most 64). Nothing of a rejected tree is drawn: a localised "content unavailable" state appears, with no detail, and `ui.content_invalid` or `ui.limit_exceeded` is reported.
2. **Every node kind is drawn** as its semantic element: text, paragraph, emphasis, strong, deletion, block quote, list and item (with order and start), heading, code (as text), link, document link, image, table (first row as column headers, with alignment, in a labelled scrolling region), break and rule. `inline` produces phrasing content only.
3. **Headings** map depth 1 to `headingBase`, capped at level 6, to fit the surrounding outline.
4. **References** are resolved only from `references`, which the presenting owner builds for the current user and context. A link to `asset:<id>` uses `assets[id].href`; an image uses `assets[id].src` and the node's alternative text; a document link uses `documents[documentId].destination`. An ordinary link is used when its destination is safe.
5. **A missing, revoked or unsafe reference** shows the link's text or the image's alternative text, not actionable, with no identifier or reason. It affects nothing else. `ui.reference_unavailable` is reported.
6. UI never parses source, draws raw HTML, fetches a document or asset, or loads an image that was not supplied as a reference. Ordinary `https` links are followed only when the user activates them.


Only current authorised source reference mappings may be supplied. Use site-relative route or safe HTTPS destination; Rich Text destination validation applies; never interpolate arbitrary URL or executable content. `UiRichText` emits no source mutation, and absence/rejection is a localised unavailable state, not successful validation. Its public references are caller-provided and scoped; changed epoch clears them. Existing UiButton, UiInput, UiSelectMenu, UiTable, UiBadge, UiAlert, UiEmptyState, UiSurface, UiWorkspace, UiAdaptiveRow and UiNavigation remain unchanged. Mock the semantic structure, keyboard interaction, disabled prop and unsafe/missing reference behaviour; do not mock owner permission. Renderer uses the approved Rich Text 1 target `validateRichTextTree`; the currently unimplemented provider operations are future implementation work, not missing public contract.
